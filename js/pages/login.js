const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmaPassword = document.getElementById("confirmPassword");
const cpfUser = document.getElementById("cpf");
const age = document.getElementById("age");
const form = document.getElementById("register");
const msgError = document.getElementsByClassName("msgError")[0];

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

username.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (checkNome()) {
    createDisplayMsgError("O nome precisa ter no minimo 3 caracteres");
    return;
  }

  let errorPassword = checkPassword();
  if (errorPassword) {
    createDisplayMsgError(errorPassword);
    return;
  }

  if (confirmPassword()) {
    createDisplayMsgError("As senhas precisam ser iguais");
    return;
  }

  if (cpf()) {
    createDisplayMsgError("O CPF inválido");
    return;
  }

  if (emailUser()) {
    createDisplayMsgError("O Email é inválido");
    return;
  }

  if (maiorIdade()) {
    createDisplayMsgError("Você não pode se cadastrar devido a sua idade");
    return;
  }

  console.log("FORMULÁRIO ENVIADO");
});

function createDisplayMsgError(mensagem) {
  msgError.textContent = mensagem;

  setTimeout(() => {
    msgError.textContent = "";
  }, 2000);
}

// mensagens para aparecer ao usuário de erro
function checkNome() {
  return username.value.length <= 3;
}

function checkPassword() {
  if (!/[A-Z]/.test(password.value)) {
    return "A senha precisa de uma letra maiuscula";
  }
  if (!/[a-z]/.test(password.value)) {
    return "A senha precisa de uma letra minuscula";
  }
  if (!/[0-9]/.test(password.value)) {
    return "A senha precisa de uma número";
  }
  if (!/[^a-zA-Z0-9\s]/.test(password.value)) {
    return "A senha precisa de um caracter especial";
  }
  if (password.value < 10) {
    return "A senha precisa ter 10 dígitos";
  }
  return null;
}

function confirmPassword() {
  console.log(password.value !== confirmaPassword.value);
  return password.value !== confirmaPassword.value;
}

function cpf() {
  return cpfUser.value.length !== 11;
}

function emailUser() {
  return !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value);
}

function maiorIdade() {
  return age.value < 18;
}
