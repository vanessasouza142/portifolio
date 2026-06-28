/* SCRIPT DO FORMULÁRIO DE CONTATO

   Este script realiza:
   - Validação dos campos obrigatórios;
   - Validação do formato do e-mail;
   - Simulação do envio do formulário;
   - Limpeza dos campos após o envio.
*/

// Obtém o formulário pelo ID definido no HTML.
const formulario = document.getElementById("contactForm");

// Adiciona um evento que será executado ao enviar o formulário.
formulario.addEventListener("submit", function (event) {

    // Impede que a página seja recarregada.
    event.preventDefault();

    // Captura os valores digitados pelo usuário.
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Expressão regular para validar o formato do e-mail.
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validação dos campos obrigatórios

    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    // Validação do formato do e-mail

    if (!emailValido.test(email)) {
        alert("Digite um endereço de e-mail válido.");
        return;
    }

    // Simulação do envio

    alert("Mensagem enviada com sucesso!");

    // Limpa todos os campos do formulário.
    formulario.reset();
});