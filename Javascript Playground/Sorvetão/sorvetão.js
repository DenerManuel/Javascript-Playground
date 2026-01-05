function sorvetaoEF() {
    var So = Number(document.getElementById("svt ef ei").value);
    var Vo = Number(document.getElementById("svt ef vi").value);
    var t = Number(document.getElementById("svt ef t").value);
    var a = Number(document.getElementById("svt ef a").value);

    var mensagem = "";
    var parágrafo = document.getElementById("svt ef r");

    mensagem = (`O espaço final é ${So + Vo * t + (a * (t ** 2)) / 2}`);
    parágrafo.innerText = mensagem
}

//======================================================================//
function sorvetaoEI() {
    var S = Number(document.getElementById("svt ei ef").value);
    var Vo = Number(document.getElementById("svt ei vi").value);
    var t = Number(document.getElementById("svt ei t").value);
    var a = Number(document.getElementById("svt ei a").value);

    var mensagem = "";
    var parágrafo = document.getElementById("svt ei r");

    mensagem = (`O espaço inicial é ${S - (Vo * t + (a * (t ** 2)) / 2)}`)
    parágrafo.innerText = mensagem
}

//========================================================================//
function sorvetaoVI() {
    var S = Number(document.getElementById("svt vi ef").value);
    var So = Number(document.getElementById("svt vi ei").value);
    var t = Number(document.getElementById("svt vi t").value);
    var a = Number(document.getElementById("svt vi a").value);

    var mensagem = "";
    var parágrafo = document.getElementById("svt vi r");

    mensagem = (`A velocidade inicial é ${(S - (So + (a * (t ** 2)) / 2)) / 2}`)
    parágrafo.innerText = mensagem
}

//==============================================================================//
function sorvetaoT() {
    var S = Number(document.getElementById("svt t ef").value);
    var So = Number(document.getElementById("svt t ei").value);
    var Vo = Number(document.getElementById("svt t vi").value);
    var a = Number(document.getElementById("svt t a").value);

    var A = a / 2
    var B = Vo
    var C = So - S
    var delta = B ** 2 - 4 * A * C

    var mensagem = "";
    var parágrafo = document.getElementById("svt t r");

    mensagem = (`O tempo é ${(-B + Math.sqrt(delta)) / (2 * A)}`)
    parágrafo.innerText = mensagem
}

//===============================================================//
function sorvetaoA() {
    var S = Number(document.getElementById("svt a ef").value);
    var So = Number(document.getElementById("svt a ei").value);
    var Vo = Number(document.getElementById("svt a vi").value);
    var t = Number(document.getElementById("svt a t").value);

    var mensagem = "";
    var parágrafo = document.getElementById("svt a r");

    mensagem = (`A aceleração é ${(S - (So + Vo * t)) / ((t ** 2) / 2)}`)
    parágrafo.innerText = mensagem
}