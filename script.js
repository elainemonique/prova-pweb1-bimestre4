const form = document.querySelector("#suporte");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const assunto = document.querySelector("#assunto");
const observacao = document.querySelector("#observacao") 
const aceito = document.querySelector("#aceito");
const aviso = document.querySelector("#aviso");

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); 

  if (nome.value.trim() === "") {
    aviso.textContent = "Informe o seu nome.";
  } else if (!email.value.includes("@")) {
    aviso.textContent = "E-mail inválido.";
  } else if (assunto.value === "Outro" && observacao.value === "") {
    aviso.textContent = "Coloque sua dúvida."
  }
   else if (aceito.checked === false) {
    aviso.textContent = "É necessario autorizar seu contato.";
  } else {
    aviso.textContent = "Seu suporte foi enviado, " + nome.value + "!";
    aviso.style.color = "#3b39c0ff";
  }
});