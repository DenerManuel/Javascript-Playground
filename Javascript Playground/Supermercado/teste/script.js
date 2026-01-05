let numero;

function salvar() {
  numero = document.getElementById("numero").value;
}

function pegarValor() {
  document.getElementById("resultado").innerText = numero;
}
