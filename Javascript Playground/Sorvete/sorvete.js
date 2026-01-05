function sorveteEF() {
    var espacoInicial = document.getElementById("sv ef ei");
    var velocidade = document.getElementById("sv ef v");
    var tempo = document.getElementById("sv ef t");

    var So = Number(espacoInicial.value);
    var V = Number(velocidadeInicial.value);
    var T = Number(tempo.value);

    var mensagem = "";
    var parágrafo = document.getElementById("sv ef r");

    mensagem = `O espaço final é ${So + V * T}`;
    parágrafo.innerText = mensagem;  
}

//==============================================================//
function sorveteEI() {
    var espacoFinal = document.getElementById("sv ei ef");
    var velocidade = document.getElementById("sv ei v");
    var tempo = document.getElementById("sv ei t");

    var S = Number(espacoFinal.value);
    var V = Number(velocidade.value);
    var T = Number(tempo.value);

    var mensagem = "";
    var parágrafo = document.getElementById("sv ei r");

    mensagem = `O espaço inicial é ${S - V * T}`;
    parágrafo.innerText = mensagem;
}

//==============================================================//
function sorveteV() {
    var espacoFinal = document.getElementById("sv v ef");
    var espaçoInicial = document.getElementById("sv v ei");
    var tempo = document.getElementById("sv v t");

    var S = Number(espacoFinal.value);
    var So = Number(espaçoInicial.value);
    var T = Number(tempo.value);

    var mensagem = ""
    var parágrafo = document.getElementById("sv v r");

    mensagem = `A velocidade é ${(S - So) / T}`;
    parágrafo.innerText = mensagem;
}

//==========================================================//
function sorveteT() {
    var espacoFinal = document.getElementById("sv t ef");
    var espacoInicial = document.getElementById("sv t ei");
    var velocidade = document.getElementById("sv t v");

    var S = Number(espacoFinal.value);
    var So = Number(espacoInicial.value);
    var V = Number(velocidade.value);

    var mensagem = "";
    var parágrafo = document.getElementById("sv t r");

    mensagem = `O tempo é ${(S - So) / V}`;
    parágrafo.innerText = mensagem;
}
