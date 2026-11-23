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