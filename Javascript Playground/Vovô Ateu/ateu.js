function vovoAteuVF() {
    var Vo = Number(document.getElementById("vva vf vi").value);
    var a = Number(document.getElementById("vva vf a").value);
    var t = Number(document.getElementById("vva vf t").value);

    var mensagem = "";
    var parágrafo = document.getElementById("vva vf r");

    mensagem = (`A velocidade final é ${Vo + a * t}`);
    parágrafo.innerText = mensagem
}

//==============================================================//
function vovoAteuVI() {
    var V = Number(document.getElementById("vva vi vf").value);
    var a = Number(document.getElementById("vva vi a").value);
    var t = Number(document.getElementById("vva vi t").value);

    var mensagem = "";
    var parágrafo = document.getElementById("vva vi r");

    mensagem = (`A velocidade inicial é ${V - a * t}`);
    parágrafo.innerText = mensagem
}

//=============================================================//
function vovoAteuA() {
    var V = Number(document.getElementById("vva a vf").value);
    var Vo = Number(document.getElementById("vva a vi").value);
    var t = Number(document.getElementById("vva a t").value);

    var mensagem = "";
    var parágrafo = document.getElementById("vva a r");

    mensagem = (`A aceleração é ${(V - Vo) / t}`);
    parágrafo.innerText = mensagem
}

//=============================================================//
function vovoateuT() {
    var V = Number(document.getElementById("vva t vf").value);
    var Vo = Number(document.getElementById("vva t vi").value);
    var a = Number(document.getElementById("vva t a").value);
    
    var mensagem = "";
    var parágrafo = document.getElementById("vva t r");

    mensagem = (`O tempo é ${(V - Vo) / a}`);
    parágrafo.innerText = mensagem
}

//=============================================================//
