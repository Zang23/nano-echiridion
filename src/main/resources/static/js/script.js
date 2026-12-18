
const objetos = document.getElementsByClassName("objeto");

let arrastando = false;
let offsetX, offsetY;

let containerAtivo = null;
let divisionAtiva = null;
let objetoAtivo = null;

function configurarObjeto(objeto) {

    // Inicia o arraste
    objeto.addEventListener("pointerdown", (e) => {

        if (e.target.closest("button, input")) return;

        if (arrastando) return;

        arrastando = true;
        objetoAtivo = objeto;

        const rect = objeto.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        objeto.style.position = "absolute";
        objeto.style.left = (rect.left + window.scrollX) + "px";
        objeto.style.top = (rect.top + window.scrollY) + "px";
        objeto.style.zIndex = "1000";

        objeto.setPointerCapture(e.pointerId);
    });

    // Movimentação
    objeto.addEventListener("pointermove", (e) => {

        if (!arrastando || objetoAtivo !== objeto) return;

        objeto.style.left = (e.clientX + window.scrollX - offsetX) + "px";
        objeto.style.top = (e.clientY + window.scrollY - offsetY) + "px";

        // Ignora o próprio objeto na detecção
        objeto.style.pointerEvents = "none";

        const elemento = document.elementFromPoint(e.clientX, e.clientY);

        const novoContainer = elemento?.closest(".container");
        const novaDivision = elemento?.closest(".division");

        objeto.style.pointerEvents = "auto";

        // Restaura o container anterior
        if (containerAtivo && containerAtivo !== novoContainer) {
            containerAtivo.style.height = "auto";
            containerAtivo.style.minHeight = "";
        }

        // Expande o novo container
        if (novoContainer) {
            novoContainer.style.height = "auto";
            novoContainer.style.minHeight = objeto.offsetHeight + "px";

            containerAtivo = novoContainer;
        } else {
            containerAtivo = null;
        }

        // Restaura a division anterior
        if (divisionAtiva && divisionAtiva !== novaDivision) {
            divisionAtiva.style.height = "";
            divisionAtiva.style.backgroundColor = "";
            divisionAtiva.style.border = "";
        }

        // Expande e destaca a nova division
        if (novaDivision) {

            const section = novaDivision.closest(".section");

            // Usa o container se existir.
            // Caso contrário, usa a própria section.
            const referencia = section.querySelector(".container") || section;

            novaDivision.style.height = (referencia.offsetHeight * 0.3) + "px";
            novaDivision.style.backgroundColor = "rgba(0, 255, 0, 0.15)";
            novaDivision.style.border = "2px solid green";

            divisionAtiva = novaDivision;

        } else {
            divisionAtiva = null;
        }
    });

    // Finaliza o arraste
    function finalizarArraste() {
        if (objetoAtivo !== objeto) return;

        arrastando = false;

        // Guarda o container de origem antes de mover
        const containerOrigem = objetoAtivo.closest(".container");

        // Soltou sobre uma division
        if (divisionAtiva) {

            const sectionAtual = divisionAtiva.closest(".section");

            const novaSection = newSection();

            sectionAtual.after(novaSection);

            novaSection.querySelector(".container").appendChild(objetoAtivo);

        }

        // Soltou sobre um container
        else if (containerAtivo) {

            containerAtivo.appendChild(objetoAtivo);

        }

        // Remove a division de origem se ficou vazio
        if (
            containerOrigem &&
            containerOrigem.childElementCount === 0
        ) {
            containerOrigem.closest(".section").remove();
        }

        // Restaura o container de destino
        if (containerAtivo) {
            containerAtivo.style.height = "auto";
            containerAtivo.style.minHeight = "";
        }

        // Restaura a division
        if (divisionAtiva) {
            divisionAtiva.style.height = "";
            divisionAtiva.style.backgroundColor = "";
            divisionAtiva.style.border = "";
        }

        containerAtivo = null;
        divisionAtiva = null;

        objetoAtivo.style.position = "relative";
        objetoAtivo.style.left = "";
        objetoAtivo.style.top = "";
        objetoAtivo.style.zIndex = "";
        objetoAtivo.style.pointerEvents = "auto";

        objetoAtivo = null;
    }

    objeto.addEventListener("pointerup", finalizarArraste);
    objeto.addEventListener("pointercancel", finalizarArraste);
}

// Configura os objetos existentes
function configurarTodos() {
    //  if (!objetos || objetos.length === 0) newObjeto();

    Array.from(objetos).forEach(configurarObjeto);
}


// Cria uma nova section
function newSection() {

    const section = document.createElement("div");
    section.classList.add("section");

    const container = document.createElement("div");
    container.classList.add("container");

    const division = document.createElement("div");
    division.classList.add("division");

    section.appendChild(container);
    section.appendChild(division);

    return section;
}

// Configura objetos iniciais
configurarTodos();

// Cria novos objetos
function newObjeto(tipo, botao) {

    let valorContainer = botao.parentElement.querySelector('input[type="number"]');
    const valor = botao.parentElement.querySelector('input[type="number"]').value;
    const group = botao.parentElement.querySelector('input[type="checkbox"]').checked;


    let div = document.createElement("div");
    div.classList.add("objeto-grupo");

    for (let i = 0; i < valor; i++) {
        div.appendChild(newCampo(tipo));
    }

    if(!group){
        Array.from(div.children).forEach(filho => {
            let divFilho = document.createElement("div");
            divFilho.classList.add("objeto-grupo");
            divFilho.appendChild(filho);
            addLogicaDiv(divFilho);
        });
    }else{
        addLogicaDiv(div);
    }

    valorContainer.value = 1;
    fecharPopup();
}

function addLogicaDiv(div) {
    div.appendChild(newObjetoOptions());
    const primeiroContainer = document.querySelector(".container");

    if (!primeiroContainer) {
        console.error("Nenhum container encontrado.");
        return;
    }
    primeiroContainer.appendChild(div);
    configurarObjeto(div);
}

function newCampo(tipo){
    let div = document.createElement("div");
    div.classList.add("objeto", tipo);
    div.dataset.tipo = tipo;
    div.dataset.id = crypto.randomUUID();

    const campo = document.createElement("input");
    campo.classList.add("campo", tipo);
    campo.setAttribute("type", "text");
    div.appendChild(campo);

    return div;
}

function newObjetoOptions(){
    const options = document.createElement("div");
    options.classList.add("container-options");

    const deletar = document.createElement("button");
    deletar.classList.add("button", "delete");
    deletar.setAttribute("onclick", "this.parentElement.parentElement.remove()");

    options.appendChild(deletar);

    return options;
}


function salvarDashboard() {
    const objetos = document.querySelectorAll(".objeto");
    const grupos = new Map();

    objetos.forEach(objeto => {
        const pai = objeto.parentElement;

        if (!grupos.has(pai)) {
            grupos.set(pai, []);
        }

        grupos.get(pai).push({
            id: objeto.dataset.id,
            tipo: objeto.dataset.tipo,
            valor: objeto.querySelector("input")?.value
        });
    });

    const dados = Array.from(grupos.values());

    console.log(dados);
    console.log(JSON.stringify(dados, null, 4));

    fetch("/dashboard/salvar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });
}

function abrirPopup() {
    document.getElementById("popup").style.display = "flex";
}

function fecharPopup() {
    document.getElementById("popup").style.display = "none";
}
