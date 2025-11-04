import { shows, capitais, estilos } from "./objetos.js";

// Montando os cards
const gridShows = document.querySelector('#grid-show');
shows.forEach(show => {
    gridShows.innerHTML += `
            <div class="border border-gray-500 rounded-t">
                <img class="w-full rounded-t-sm" src="
                ${show.banner}" alt="${show.banda}">
            <div class="px-3 my-5">
                <h3 class="text-2xl font-semibold text-center ">${show.banda}</h3>
                <div class="flex justify-between">
                    <p>Data: ${show.data}</p>
                    <p>Local: ${show.local}</p>
                </div>
                <a class="block w-full btn py-2 my-7 bg-indigo-900 text-white text-center rounded-sm hover:bg-indigo-700 duration-500" href="">Comprar Ingressos</a>
            </div>
            </div>
    `
});

// Populando os selects 
const localShow = document.querySelector('#localShow');
const estiloMusical = document.querySelector('#estiloMusical');

capitais.forEach(capital => {
    localShow.innerHTML += 
`

<option value="${capital}">${capital}</option>

`
});

estilos.forEach(estilo => {
    estiloMusical.innerHTML += 
`

<option value="${estilo}">${estilo}</option>

`
});

// Montando a tabela 
document.querySelector('#formShows').addEventListener('submit', function(e){
    //Cancelar o envento padrão
    e.preventDefault();

    // Recuperar o tbody 
    const tbody = document.querySelector('#historicoShows');

    // Recuperar os campos do formulario 
       const nome = document.querySelector('#nomeBanda').value;
       let dataShow = document.querySelector('#dataShow').value;
       const localShow = document.querySelector('#localShow').value;
       const estilo = document.querySelector('#estiloMusical').value;

    // Arrumando data
    const data = new Date(dataShow + 'T12:00:00');
    dataShow = data.toLocaleDateString('pt-BR'); 

    // Montar a tabela com os dados 
    tbody.innerHTML += `
    <td class= "text-center border border-e border-gray-300 p-2">${nome}</td>
    <td class= "text-center border border-e border-gray-300 p-2">${dataShow}</td>
    <td class= "text-center border border-e border-gray-300 p-2">${localShow}</td>
    <td class= "text-center border border-e border-gray-300 p-2">${estilo}</td>
    `;

    // Limpando os forms 
    this.reset();
});