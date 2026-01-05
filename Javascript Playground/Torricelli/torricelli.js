function torricelliVF() {
    var Vo = Number(document.getElementById("t vf vi").value);
    var a = Number(document.getElementById("t vf a").value);
    var deltaS = Number(document.getElementById("t vf ds").value);

    var mensagem = "";
    var parágrafo = document.getElementById("t vf r");

    mensagem = (`A velocidade final é ${Math.sqrt(Vo ** 2 + 2 * a * deltaS)}`);
    parágrafo.innerText = mensagem
}

//=============================================================================//
function torricelliVI() {
    var V = Number(document.getElementById("t vi vf").value);
    var a = Number(document.getElementById("t vi a").value);
    var deltaS = Number(document.getElementById("t vi ds").value);

    var mensagem = "";
    var parágrafo = document.getElementById("t vi r");

    mensagem = (`A velocidade inicial é ${Math.sqrt((V ** 2) - (2 * a * deltaS))}`);
    parágrafo.innerText = mensagem
}

//==================================================================================//
function torricelliA() {
    var V = Number(document.getElementById("t a vf").value);
    var Vo = Number(document.getElementById("t a vi").value);
    var deltaS = Number(document.getElementById("t a ds").value);

    var mensagem = "";
    var parágrafo = document.getElementById("t a r");

    mensagem = (`A aceleração é ${(((V ** 2 - Vo ** 2) / deltaS) / 2)}`);
    parágrafo.innerText = mensagem
}

//=======================================================================//
function torricelliDS() {
    var V = Number(document.getElementById("t ds vf").value);
    var Vo = Number(document.getElementById("t ds vi").value);
    var a = Number(document.getElementById("t ds a").value);

    var mensagem = "";
    var parágrafo = document.getElementById("t ds r");

    mensagem = (`O Delta S é ${(V ** 2 - Vo ** 2) / (2 * a)}`);
    parágrafo.innerText = mensagem
}