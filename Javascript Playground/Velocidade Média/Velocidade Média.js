function velocidadeMediaV() {
    var espacoInicial = document.getElementById("vmv ei");
    var espacoFinal = document.getElementById("vmv ef");
    var tempo = document.getElementById("vmv t");

    var eI = Number(espacoInicial.value);
    var eF = Number(espacoFinal.value);
    var t = Number(tempo.value);

    var mensagem = "";
    var parágrafo = document.getElementById("vmv r");

    mensagem = (`A velocidade é ${(eF - eI) / t}`);
    parágrafo.innerText = mensagem
}

//=======================================================//
function velocidadeMédiaT() {
    var espacoInicial = document.getElementById("vmt ei");
    var espacoFinal = document.getElementById("vmt ef");
    var velocidade = document.getElementById("vmt v");

    var eI = Number(espacoInicial.value);
    var eF = Number(espacoFinal.value);
    var v = Number(velocidade.value);

    var mensagem = "";
    var parágrafo = document.getElementById("vmt r");

    mensagem = (`O tempo é ${(eF - eI) / v}`);
    parágrafo.innerText = mensagem
}

//=======================================================//
function velocidadeMédiaE() {
    var tempo = document.getElementById("vme t");
    var velocidade = document.getElementById("vme v");

    var t = Number(tempo.value);
    var v = Number(velocidade.value);

    var mensagem = "";
    var parágrafo = document.getElementById("vme r");

    mensagem = (`O espaço é ${v * t}`);
    parágrafo.innerText = mensagem
}