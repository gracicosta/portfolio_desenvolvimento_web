// Javascript da página portfolio.html
const articles = document.querySelectorAll('.container-articles article');
const dots = document.querySelectorAll('.dot');
const leftBtn = document.querySelector('.btn-arrow.left');
const rightBtn = document.querySelector('.btn-arrow.right');
 
let current = 0;
 
// Função para rolagem dos temas dos projetos academicos
function showSlide(index) {
    // Percorre todos os articles, adiciona uma classe active se o indice dele (i) for igual ao indice desejado e remove se não for, assim somente um article fica visivel.
    articles.forEach((art, i) => {
        art.classList.toggle('active', i === index);
    });
    // Ocorre o mesmo com os pontos de navegação.
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    // Atualiza a variável global current para saber em qual slide está
    current = index;

    // Se o current for igual a 0, desabilita o botão esquerdo
    leftBtn.disabled = current === 0;
    // Se o current estiver no ultimo slide, desabilita o botão direito
    rightBtn.disabled = current === articles.length - 1;
}
 
// Aciona um evento de click se o current for maior que 0 e menor que o limite menos 1 do botão esquerdo
leftBtn.addEventListener('click', () => {
    if (current > 0) showSlide(current - 1);
});

// Aciona um evento de click se o current for menor que o limite dele e se o tamanho dele for maior que 1, no botão direito 
rightBtn.addEventListener('click', () => {
    if (current < articles.length - 1) showSlide(current + 1);
});

// Evento de click nos pontos de navegação, passando o valor do indice como argumento
dots.forEach((dot, i) => {
    dot.addEventListener('click', () => showSlide(i));
});

// Inicializa a função
showSlide(0);