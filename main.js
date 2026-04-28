// Procura o botão no HTML pelo ID dele
const botao = document.getElementById('botaoComprar');

// Cria uma função que será executada quando o usuário clicar
function clicarNoBotao() {
    alert("Parabéns! O fone foi adicionado ao seu carrinho.");
}

// Avisa ao navegador: "Fique de olho! Se alguém clicar no botão, chame a função acima"
botao.addEventListener('click', clicarNoBotao);