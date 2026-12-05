const abas = document.querySelector(".abas");
const fundoOriginal = document.querySelector(".fundo");
const abaLimpa = fundoOriginal.cloneNode(true);

let contador = 1;

function criarAba() {
    const aba = document.createElement("div");
    aba.classList.add("aba", "ativa");
    aba.innerHTML = `
    <span>Aba ${++contador}</span>
    <button class="fechar">×</button>
    `;

    document.querySelector(".ativa")?.classList.remove("ativa");
    abas.insertBefore(aba, document.querySelector(".nova-aba"));

    const fundo = abaLimpa.cloneNode(true);
    fundoOriginal.replaceWith(fundo);

    aba.fundo = fundo;

    aba.addEventListener("click", () => selecionarAba(aba));

    aba.querySelector(".fechar").addEventListener("click", e => {
        e.stopPropagation();
        fecharAba(aba);
    });
    selecionarAba(aba);
}

function selecionarAba(aba) {
    document.querySelector(".ativa")?.classList.remove("ativa");

    const fundoAtual = document.querySelector(".fundo");
    const fundoAnterior = aba.fundo;

    if (fundoAtual !== fundoAnterior) {
        fundoAtual.replaceWith(fundoAnterior);
    }

    aba.classList.add("ativa");
}

function fecharAba(aba) {
    const anterior = aba.previousElementSibling;
    const proxima = aba.nextElementSibling;
    const estavaAtiva = aba.classList.contains("ativa");

    aba.remove();

    if (estavaAtiva) {
        if (abas.querySelector(".aba")) {
            selecionarAba(
                anterior?.classList.contains("aba") ? anterior : proxima
            );
        } else {
            criarAba();
        }
    }
}

const primeiraAba = document.querySelector(".aba");
primeiraAba.fundo = fundoOriginal;

primeiraAba.addEventListener("click", () => selecionarAba(primeiraAba));

primeiraAba.querySelector(".fechar").addEventListener("click", e => {
    e.stopPropagation();
    fecharAba(primeiraAba);
});

document.querySelector(".nova-aba").addEventListener("click", criarAba);
