// JS para o formulário
const form = document.getElementById("formContato");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  successMsg.style.display = "block";
  form.reset();
});
