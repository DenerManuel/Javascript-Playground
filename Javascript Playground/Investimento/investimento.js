function investimento() {
    var elementInput = document.getElementById("valor");
    var elementInput2 = document.getElementById("porcentagem");
    var elementInput3 = document.getElementById("anos");

    var valor = elementInput.value 
    var porcentagem = elementInput2.value 
    var anos = elementInput3.value

    valor = Number(valor);
    porcentagem = Number(porcentagem);
    anos = Number(anos);
    
    var parágrafo = document.getElementById("resultado");
    var resultado = 0
    for (i = 1 ; i <= anos ; i++) {
        var juros = valor * porcentagem / 100  
        valor = valor + juros
    }
    resultado = valor
    parágrafo.innerText = `O valor final é ${(resultado.toFixed(2))} reais`
}