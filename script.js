// Validação do formulário de contato
function validarFormulario(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nome || !email || !mensagem) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Por favor, insira um e-mail válido.");
    return;
  }

  alert("Mensagem enviada com sucesso!");
  document.getElementById("contatoForm").reset();
}

// Alternar tema claro/escuro
function alternarTema() {
  document.body.classList.toggle("dark-theme");

  const btn = document.getElementById("btnTema");

  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("tema", "escuro");
    btn.textContent = "🌞"; // mostra sol no tema escuro
  } else {
    localStorage.setItem("tema", "claro");
    btn.textContent = "🌙"; // mostra lua no tema claro
  }
}

// Carregar preferência ao abrir o site
window.onload = function() {
  const temaSalvo = localStorage.getItem("tema");
  const btn = document.getElementById("btnTema");

  if (temaSalvo === "escuro") {
    document.body.classList.add("dark-theme");
    btn.textContent = "🌞";
  } else {
    btn.textContent = "🌙";
  }
};