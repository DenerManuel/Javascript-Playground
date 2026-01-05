function porcentagemM1() {
    var n1 = document.getElementById("m1 num1");
    var n2 = document.getElementById("m1 num2");
    
    var num1 = Number(n1.value);
    var num2 = Number(n2.value);

    var mensagem = ""
    var parágrafo = document.getElementById("m1 rp");

    mensagem = num1 * 100 / num2
    parágrafo.innerText = `${mensagem}%`
}

//---------------------------------------------------//
function porcentagemM2() {
    var n1 = document.getElementById("m2 num1");
    var n2 = document.getElementById("m2 num2");

    var num1 = Number(n1.value);
    var num2 = Number(n2.value);

    var mensagem = ""
    var parágrafo = document.getElementById("m2 rp");
    
    mensagem = num2 * num1 / 100
    parágrafo.innerText = mensagem  
}

//---------------------------------------------------//
function porcentagemM3() {
    var n1 = document.getElementById("m3 num1");
    var n2 = document.getElementById("m3 num2");

    var num1 = Number(n1.value);
    var num2 = Number(n2.value);

    var mensagem = ""
    var parágrafo = document.getElementById("m3 rp");
    
    mensagem = `${(num1 / num2) * 100}%`
    parágrafo.innerText = mensagem
}