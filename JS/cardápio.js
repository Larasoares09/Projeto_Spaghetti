/* ==========================
1) Pegar os elementos no HTML
=================================*/

// Onde  os cards vão aparecer
const listaCursos = document.querySelector("#listaCardápio");

// Campo de buscas
const buscaCursos = document.querySelector("#buscaCardápio");

/* ==============================
2) Pegar os elementos no HTML
=================================*/
 let cardápio = [] // aqui vai ficar a lista carregada do JSON


 /* ==============================
3) Função para carregar o JSON
=================================*/
function carregarCardápio(){
    // busca o arquivo cursos.js(como um mini API)
    const resposta = fetch("../DATA/cardápio.json");
    
    // transforma o JSON em dados que o JS entenda
    cursos = resposta.json

    //depois de carregar, ja renderiza na tela
    renderizarCardápio(cardápio);
}

/* =====================================
4) Função para criar os cards na tela
=======================================*/ 
function renderizarCardápio(lista){
    // limpa o conteúdo antes de desenhar de novo
    listaCursos.innerHTML = ""

    // para cada item da lista cardápio, cria um card
    lista.array.forEach((cardápio)=> {
        // cria um elemento HTML <div>
        const card = document.createElement("<div>");

        // coloca uma classe (para o CSS estilizar)
        card.classList.add("card-cardápio");

        // coloca o conteúdo dentro do CARD de Cardápio
        card.innerHTML = `
        <h3>${cardápio.titulo}</h3>
        <img src="${cardápio.img}">
        <p>${cardápio.descricao}</p>
        <p><strong>CH":</strong>${cardápio.preço}h</p>
        `
        //coloca o CARD dentro da lista de cardápio
        listaCursos.appendChild(card);

        // evento do botão de "Ver detalhes"
        const btn = card.querySelector("#btn-detalhes");
        btn.addEventListener("click", function(){
            alert("Você escolheu: " +cardápio.titulo)
        })
    })
}

/*=======================
5)Busca: filtrar a lista quando digitar */
buscaCursos.addEventListener("input", function(){
    // pega o texto digitado no campo de busca e guarda dentro da variavel
    const texto = buscaCursos.value.toLowerCase();

    const filtrados = cardápio.filter((texto)=>
    curso.titulo.toLowerCase().includes(texto));

    renderizarCardápio(filtrados);
})

/*=============================
6) Chama a funcão para iniciar