function par() {
    var recebeNumero = document.getElementById("num");
    var num = Number(recebeNumero.value)

    var mensagem = ""
    var parágrafo = document.getElementById("resultado")

    if (num % 2 == 0) {
        mensagem = "Esse número é par"
    }
    else {
        mensagem = "Esse número é ímpar"
    }
    parágrafo.innerText = mensagem
}

var num = Number(prompt("Digite um número:"))

if (num % 2 == 0) {
    alert("Esse número é par")
}
else {
    alert("Esse número é ímpar")
}