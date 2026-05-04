// Javascript da página contato
function handleSubmit(event) {
    event.preventDefault(); // Serve para cancelar o comportamento padrão que o navegador executaria automaticamente ao ocorrer um evento.

    const form = document.getElementById("contact-form");

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    const bannerSuccess = document.getElementById("banner-success");
    const bannerError = document.querySelector("#banner-error");
    const bannerErrorText = document.getElementById("banner-error-text");

    // Variavel para validar true ou false
    let isValid = true;

    // Limpa erros antigos
    nameError.style.display = "none";
    emailError.style.display = "none";
    messageError.style.display = "none";

    name.setAttribute("aria-invalid", "false");
    email.setAttribute("aria-invalid", "false");
    message.setAttribute("aria-invalid", "false");

    bannerSuccess.style.display = "none";
    bannerError.style.display = "none";

    // Validação do nome
    if (name.value.trim() === "") {
        nameError.textContent = "Digite seu nome.";
        nameError.style.display = "block";
        name.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    // Validação do e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        emailError.textContent = "Digite seu e-mail.";
        emailError.style.display = "block";
        email.setAttribute("aria-invalid", "true");
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
        emailError.textContent = "Digite um e-mail válido.";
        emailError.style.display = "block";
        email.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    // Validação da mensagem
    if (message.value.trim() === "") {
        messageError.textContent = "Digite sua mensagem.";
        messageError.style.display = "block";
        message.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    // Se tiver erro
    if (!isValid) {
    bannerErrorText.textContent = "Preencha os campos corretamente.";
    bannerError.style.display = "flex";

    // Foca no primeiro campo inválido
    if (name.getAttribute("aria-invalid") === "true") {
        name.focus();
    } else if (email.getAttribute("aria-invalid") === "true") {
        email.focus();
    } else if (message.getAttribute("aria-invalid") === "true") {
        message.focus();
    }

    return;
}

    // Se estiver tudo certo
    form.reset();

    bannerSuccess.style.display = "flex";
}
