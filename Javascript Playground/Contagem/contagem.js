function fatoriall() {
    var num = Number(document.getElementById("f n").value);

    var mensagem = "";
    var parágrafo = document.getElementById("f r");

    var acumulador = 1

    for (i = 1 ; i <= num ; i++) {
        acumulador *= i;
    }
    mensagem = (`${num}! = ${acumulador}`);
    parágrafo.innerText = mensagem
}

//=========================================================//
function fatorial(N) {
    var acumulador = 1

    for (i = 1 ; i <= N ; i++) {
        acumulador *= i;
    }
    return(acumulador)
}

//========================================================//
function permutacaoS() {
    var N = Number(document.getElementById("ps n").value);

    var mensagem = "";
    var parágrafo = document.getElementById("ps r");

    var nF = fatorial(N)
    mensagem = (`P = ${nF}`);
    parágrafo.innerText = mensagem
}

//========================================================//
function permutacaoR() {
    var N = Number(document.getElementById("pr te").value);
    var n = Number(document.getElementById("pr er").value);

    var mensagem = "";
    var parágrafo = document.getElementById("pr r");
}