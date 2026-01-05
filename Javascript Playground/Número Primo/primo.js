function primo() {
    var numeroDigitado = document.getElementById("num primo");
    var num = Number(numeroDigitado.value);
    var mensagem = ""
    var parágrafo = document.getElementById("primo resultado");
    
    if (num == 1) {
        mensagem = "Esse número não é primo"
    }
    else {
        var resto = 0

        for (i = num ; i >= 1 ; i--) {
            if (num % i == 0) {
                resto++
            }
        }
        if (resto > 2) {
            mensagem = "Esse número não é primo"
        }
        else {
            mensagem = "Esse número é primo"
        }
    }
    parágrafo.innerText = mensagem
}