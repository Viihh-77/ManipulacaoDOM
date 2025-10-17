
// 1. p1 - Selecione o campo de input #nome-input e o <h3> com id #cartao-nome.
const nomeInput = document.getElementById('nome-input');
const cartaoNome = document.getElementById('cartao-nome');

// 1. p2 - Adicione um evento input ao campo de texto. Toda vez que o usuário 
// digitar algo, o texto dentro do #cartao-nome deve ser atualizado em tempo real.
nomeInput.addEventListener('input', function() {
    const nomeDigitado = nomeInput.value;
    cartaoNome.innerText = nomeDigitado;
});

// ---------------------------------------------------------------

// 2. p1 - Selecione o cartão (#cartao) e os botões de cor (#btn-azul e #btn-verde).
const cartao = document.getElementById('cartao');
const btnAzul = document.getElementById('btn-azul');
const btnVerde = document.getElementById('btn-verde');

// 2. p2 - Adicione um evento de click ao botão azul que remove a classe fundo-verde 
// (se existir) e adiciona a classe fundo-azul ao cartão.
btnAzul.addEventListener('click', function() {
    cartao.classList.remove('fundo-verde');
    cartao.classList.add('fundo-azul');
});

// 2. p3 - Faça o mesmo para o botão verde, adicionando a classe fundo-verde e removendo fundo-azul.
btnVerde.addEventListener('click', function() {
    cartao.classList.remove('fundo-azul');
    cartao.classList.add('fundo-verde');
});

// ---------------------------------------------------------------

// 3. p1 - Selecione o botão #btn-fonte.
const btnFonte = document.getElementById('btn-fonte');

// 3. p2 - Adicione um evento de click que usa classList.toggle() para 
// adicionar/remover a classe fonte-alternativa do cartão.
btnFonte.addEventListener('click', function() {
    cartao.classList.toggle('fonte-alternativa');
});

// ---------------------------------------------------------------

// 4. p1 - Selecione o <select> com id #imagem-select e a imagem #cartao-img.
const imagemSelect = document.getElementById('imagem-select');
const cartaoImg = document.getElementById('cartao-img');

// 4. p2 - Adicione um evento change ao <select>. Quando o usuário escolher uma 
// nova opção, use setAttribute() para mudar o src da imagem para o valor da opção selecionada.
imagemSelect.addEventListener('change', function() {
    const novaImagem = imagemSelect.value;
    cartaoImg.setAttribute('src', novaImagem);
});

// ---------------------------------------------------------------

// 5. p1 - Selecione o input #habilidade-input, o botão #btn-adicionar e a lista <ul> 
// com id #lista-habilidades.
const habilidadeInput = document.getElementById('habilidade-input');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaHabilidades = document.getElementById('lista-habilidades');

// 5. p2 - Adicione um evento de click ao botão #btn-adicionar.
// 5. p3 - Dentro do evento, crie um novo elemento <li> com document.createElement().
// 5. p4 - Defina o textContent do novo <li> para o valor do input de habilidade.
// 5. p5 - Adicione o novo <li> à lista de habilidades usando appendChild().

btnAdicionar.addEventListener('click', function() {
    const novaHabilidade = habilidadeInput.value;
    const novoLi = document.createElement('li');
    novoLi.textContent = novaHabilidade;
    listaHabilidades.appendChild(novoLi);
    habilidadeInput.value = ''; // 5. p6 - Bônus: Limpe o campo de input depois de adicionar a habilidade.
})

