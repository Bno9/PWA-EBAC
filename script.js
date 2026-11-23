console.log("SCRIPT CARREGADO");

console.log(
    "beforeinstallprompt disponível:",
    "onbeforeinstallprompt" in window
);

window.addEventListener('beforeinstallprompt', (event) => {
    console.log("EVENTO DE INSTALAÇÃO DISPARADO!");
});

if('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
    .then(function(registration) {
        console.log('Service Worker registrado com sucesso:', registration);
    })
    .catch(function(error) {
        console.log('Falha ao registrar o Service Worker:', error);
    });
}

const botaoInstalar = document.getElementById('botaoInstalar');
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    console.log('Evento beforeinstallprompt disparado');
    botaoInstalar.style.display = 'block';
});

botaoInstalar.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`Usuário escolheu: ${outcome}`);
        deferredPrompt = null;
        botaoInstalar.style.display = 'none';
    }
});

const form = document.querySelector("#formEntrada");

const entradas = JSON.parse(localStorage.getItem("entradas")) || [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const titulo = document.querySelector("#titulo").value;
    const descricao = document.querySelector("#descricao").value;
    const data = document.querySelector("#data").value;

    const entrada = {
        titulo: titulo,
        descricao: descricao,
        data: formatarData(data)
    };

    entradas.push(entrada);

    localStorage.setItem("entradas", JSON.stringify(entradas));

    form.reset();

    listarEntradas();

    console.log(entradas);
});

function listarEntradas() {
    const lista = document.querySelector("#listaEntradas");

    lista.innerHTML = "";

    entradas.forEach((entrada, indice) => {
        const item = document.createElement("li");

        item.innerHTML = `
            <h3>${entrada.titulo}</h3>
            <p>${entrada.descricao}</p>
            <span>${entrada.data}</span>
            <button onclick="removerEntrada(${indice})">
                Remover
            </button>
        `;

        lista.appendChild(item);
    });
}

const btnListar = document.querySelector("#btnListar");

btnListar.addEventListener("click", listarEntradas);


function removerEntrada(index) {
    entradas.splice(index, 1);

    localStorage.setItem("entradas", JSON.stringify(entradas));

    listarEntradas();
}

function formatarData(data) {
    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}