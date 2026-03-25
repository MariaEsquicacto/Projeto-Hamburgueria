// CARROSEL
let index = 0;
const slides = document.querySelector(".slides");
const cards = document.querySelectorAll(".cardc");
const totalSlides = cards.length;

setInterval(() => {
    index++;
    if (index >= totalSlides) {
        index = 0;
    }

    const cardWidth = cards[0].offsetWidth + 15; // largura + gap
    slides.style.transform = `translateX(-${index * cardWidth}px)`;

}, 3000);

// ITENS
const categorias = document.querySelectorAll(".cards");

categorias.forEach(card => {
    card.addEventListener("click", () => {

        // Remove borda de todos
        categorias.forEach(c => c.classList.remove("ativo"));

        // Adiciona borda no clicado
        card.classList.add("ativo");

        // Pega o destino
        const destino = document.getElementById(card.dataset.target);

        // Rola suavemente até a seção
        destino.scrollIntoView({
            behavior: "smooth"
        });

    });
});

// VOLTAR PEDIDOS
function Voltar(){
    window.location.href = "../view/home.html"
}

// PAG ENDERECO
function Endereco(){
    window.location.href = "../view/endereco.html"
}

//voltar endereco
function Voltare(){
    window.location.href = "../view/pedido.html"
}

