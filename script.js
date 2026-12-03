if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("/service-worker.js")
            .then((registration) => {
                console.log("Service Worker registrado com sucesso:", registration.scope);
            })
            .catch((error) => {
                console.log("Falha ao registrar o Service Worker:", error);
            });
    });
}

const botaoInstalar = document.getElementById("botaoInstalar");
let deferredPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (botaoInstalar) {
        botaoInstalar.style.display = "block";
    }
});

botaoInstalar?.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    botaoInstalar.style.display = "none";
});

const form = document.querySelector("#formEntrada");

function carregarEntradas() {
    try {
        return JSON.parse(localStorage.getItem("entradas")) || [];
    } catch {
        return [];
    }
}

function salvarEntradas(lista) {
    try {
        localStorage.setItem("entradas", JSON.stringify(lista));
    } catch (error) {
        console.error("Erro ao salvar no localStorage:", error);
    }
}

const entradas = carregarEntradas();

form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const titulo = document.querySelector("#titulo").value.trim();
    const descricao = document.querySelector("#descricao").value.trim();
    const data = document.querySelector("#data").value;

    if (!titulo || !descricao || !data) return;

    entradas.push({
        titulo,
        descricao,
        data: formatarData(data),
        concluida: false
    });

    salvarEntradas(entradas);
    form.reset();
    listarEntradas();
    atualizarPainel();
});

function listarEntradas() {
    const lista = document.querySelector("#listaEntradas");
    if (!lista) return;

    lista.innerHTML = "";

    entradas.forEach((entrada, indice) => {
        const item = document.createElement("li");

        item.innerHTML = `
            <h3>${entrada.titulo}</h3>
            <p>${entrada.descricao}</p>
            <span>${entrada.data}</span>
            <p>Status: ${entrada.concluida ? "Concluída" : "Pendente"}</p>
            <button type="button" onclick="alternarConclusao(${indice})">
                ${entrada.concluida ? "Reabrir tarefa" : "Concluir tarefa"}
            </button>
            <button type="button" onclick="removerEntrada(${indice})">
                Remover
            </button>
        `;

        lista.appendChild(item);
    });
}

document.querySelector("#btnListar")?.addEventListener("click", listarEntradas);

function removerEntrada(index) {
    entradas.splice(index, 1);
    salvarEntradas(entradas);
    listarEntradas();
    atualizarPainel();
}

function alternarConclusao(index) {
    entradas[index].concluida = !entradas[index].concluida;
    salvarEntradas(entradas);
    listarEntradas();
    atualizarPainel();
}

function atualizarPainel() {
    const total = entradas.length;
    const concluidas = entradas.filter((entrada) => entrada.concluida).length;
    const pendentes = total - concluidas;
    const porcentagem = total > 0 ? Math.round((concluidas / total) * 100) : 0;

    document.querySelector("#totalTarefas").textContent = total;
    document.querySelector("#tarefasConcluidas").textContent = concluidas;
    document.querySelector("#tarefasPendentes").textContent = pendentes;
    document.querySelector("#barraProgresso").style.width = `${porcentagem}%`;
    document.querySelector("#porcentagemProgresso").textContent = `${porcentagem}% concluído`;

    const ultimas = document.querySelector("#ultimasEntradas");
    ultimas.innerHTML = "";

    const recentes = entradas.slice().reverse().slice(0, 5);
    recentes.forEach((entrada) => {
        const item = document.createElement("li");
        item.innerHTML = `
            <strong>${entrada.titulo}</strong>
            <span>${entrada.concluida ? "Concluída" : "Pendente"}</span>
        `;
        ultimas.appendChild(item);
    });
}

function formatarData(data) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}

listarEntradas();
atualizarPainel();