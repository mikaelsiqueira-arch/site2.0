// Mensagem no console
console.log("Site LifeTech carregado com sucesso!");

// Efeito ao clicar nos botões
const botoes = document.querySelectorAll(".btn-primary");

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        alert("Obrigado por acessar nossos serviços!");

    });

});