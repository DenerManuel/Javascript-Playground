function comparar() {
    var valor1 = document.getElementById("v1 c"); 
    var valor2 = document.getElementById("v2 c"); 
   
    var v1 = Number(valor1.value);
    var v2 = Number(valor2.value); 

    var mensagem = "";
    var parágrafo = document.getElementById("r c");

    if (v2 < v1) {
        mensagem = (`A diferença do valor 1 para o valor 2 é de ${v1 - v2} reais`);
    }
    else if (v1 < v2) {
        mensagem = (`A diferença do valor 2 para o valor 1 é de ${v2 - v1} reais`);
    }
    else {
        mensagem = (`Os 2 valores são iguais.`);
    }
    parágrafo.innerText = mensagem;
}