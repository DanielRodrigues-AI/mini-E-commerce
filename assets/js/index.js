let track = document.getElementById("track");
let nomeEl = document.getElementById("nomeProduto");
let precoEl = document.getElementById("precoProduto");
let quantidade = document.getElementById("quantidade");
let precoTotalEl = document.getElementById("preço-total");

let precoTotal = 0;
let carrinho = {};
let currentIndex = 0;

let produtos = [
    { nome: "Celular", valor: 1000 },
    { nome: "Fone", valor: 200 },
    { nome: "Óculos VR", valor: 500 }
];

function getCards() {
    return Array.from(track.children);
}

function updateUI() {
    let cards = getCards();
    let firstIndex = cards[0].dataset.index;

    let p = produtos[currentIndex];

    nomeEl.textContent = p.nome;
    precoEl.textContent = `R$ ${p.valor}`;
}
function nextSlide() {
    let cards = getCards();
    track.appendChild(cards[0]);

    currentIndex = (currentIndex + 1) % produtos.length;

    updateUI();
}

function prevSlide() {
    let cards = getCards();
    track.insertBefore(cards[cards.length - 1], cards[0]);

    currentIndex = (currentIndex - 1 + produtos.length) % produtos.length;

    updateUI();
}

function init() {
    let cards = getCards();

    cards.forEach((card, i) => {
        card.dataset.index = i;
    });

    updateUI();
}

init();

function renderCarrinho() {
    const lista = document.querySelector('.lista-carrinho');
    lista.innerHTML = '';

    Object.values(carrinho).forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-carrinho';
        div.innerHTML = `<span>${item.produto}</span><span>${item.qtd}x</span>`;
        lista.appendChild(div);
    });

    const badge = document.querySelector('.badge');
    const totalItens = Object.values(carrinho).reduce((a, b) => a + b.qtd, 0);
    badge.textContent = totalItens || '';
}

function adicionarcarrinho() {
    const produtoSelecionado = produtos[currentIndex];
    const qtd = Number(quantidade.value) || 1;

    if (!carrinho[produtoSelecionado.nome]) {
        carrinho[produtoSelecionado.nome] = {
            produto: produtoSelecionado.nome,
            qtd: 0
        };
    }

    carrinho[produtoSelecionado.nome].qtd += qtd;

    precoTotal += produtoSelecionado.valor * qtd;
    precoTotalEl.textContent = `Total: R$ ${precoTotal}`;

    renderCarrinho();
    showToast(`${produtoSelecionado.nome} adicionado`);
}

function limparcarrinho() {
    carrinho = {};
    precoTotal = 0;
    precoTotalEl.textContent = 'Total: R$ 0';
    renderCarrinho();
    showToast("Carrinho limpo");
}

function mostrarcarrinho() {
    document.querySelector('.painel-carrinho').classList.toggle('active');
}

function showToast(msg) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2500);
}