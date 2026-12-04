const objetos = document.getElementsByClassName("objeto");

const containers = Array.from(
    document.getElementsByClassName("container")
);

let arrastando = false;
let offsetX, offsetY;
let containerAtivo = null;
let objetoAtivo = null;

function configurarObjeto(objeto) {

    // Inicia o arraste
    objeto.addEventListener("pointerdown", (e) => {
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

        objeto.style.pointerEvents = "none";

        const elemento = document.elementFromPoint(e.clientX, e.clientY);
        const novoContainer = elemento?.closest(".container");

        objeto.style.pointerEvents = "auto";

        // Restaura o container anterior
        // Restaura o container anterior
        if (containerAtivo && containerAtivo !== novoContainer) {
            containerAtivo.style.height = "auto";
            containerAtivo.style.minHeight = "";
        }

        // Expande o novo container
        if (novoContainer && containers.includes(novoContainer)) {
            novoContainer.style.height = "auto";
            novoContainer.style.minHeight = objeto.offsetHeight + "px";
            containerAtivo = novoContainer;
        } else {
            containerAtivo = null;
        }
    });

    // Finaliza o arraste
    function finalizarArraste() {
        if (objetoAtivo === null) return;

        arrastando = false;

        if (containerAtivo) {
            containerAtivo.appendChild(objetoAtivo);
            containerAtivo.style.height = "auto";
            containerAtivo.style.minHeight = "";
            containerAtivo = null;
        }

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
    Array.from(objetos).forEach(configurarObjeto);
}

configurarTodos();

// Cria novos objetos
function novo() {
    const div = document.createElement("div");
    div.classList.add("objeto");

    containers[0].appendChild(div);

    configurarObjeto(div);
}
