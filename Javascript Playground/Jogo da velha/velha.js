let linha1 = [];
let linha2 = [];
let linha3 = [];
let coluna = [linha1, linha2, linha3];
let jogador = 1;
let jogador1 = "";
let jogador2 = "";
let paragrafo = document.getElementById("mensagem");

function verificar() {
    if (((coluna[0][0] == 0) && (coluna[0][1] == 0) && (coluna[0][2] == 0)) || ((coluna[0][0] == 1) && (coluna[0][1] == 1) && (coluna[0][2] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[1][0] == 0) && (coluna[1][1] == 0) && (coluna[1][2] == 0)) || ((coluna[1][0] == 1) && (coluna[1][1] == 1) && (coluna[1][2] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[2][0] == 0) && (coluna[2][1] == 0) && (coluna[2][2] == 0)) || ((coluna[2][0] == 1) && (coluna[2][1] == 1) && (coluna[2][2] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[0][0] == 0) && (coluna[1][0] == 0) && (coluna[2][0] == 0)) || ((coluna[0][0] == 1) && (coluna[1][0] == 1) && (coluna[2][0] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[0][1] == 0) && (coluna[1][1] == 0) && (coluna[2][1] == 0)) || ((coluna[0][1] == 1) && (coluna[1][1] == 1) && (coluna[2][1] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[0][2] == 0) && (coluna[1][2] == 0) && (coluna[2][2] == 0)) || ((coluna[0][2] == 1) && (coluna[1][2] == 1) && (coluna[2][2] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[0][0] == 0) && (coluna[1][1] == 0) && (coluna[2][2] == 0)) || ((coluna[0][0] == 1) && (coluna[1][1] == 1) && (coluna[2][2] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
    else if (((coluna[0][2] == 0) && (coluna[1][1] == 0) && (coluna[2][0] == 0)) || ((coluna[0][2] == 1) && (coluna[1][1] == 1) && (coluna[2][0] == 1))) {
        if (jogador == 1) {
            alert(`${jogador1} ganhou`);
        }
        else if (jogador == 0) {
            alert(`${jogador2} ganhou`);
        }
    }
}

//========================================================================//
function comecar() {
    let paragrafo = document.getElementById("mensagem");

    jogador1 = document.getElementById("j1").value;
    jogador2 = document.getElementById("j2").value;

    paragrafo.innerText = (`${jogador1}, é a sua vez`)
}

//=========================================================//
function superiorEsquerdo() {
    let sE = document.getElementById("sE");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[0][0] = 1
        sE.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[0][0] = 0;
        sE.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//=========================================================//
function superior() {
    let s = document.getElementById("s");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[1][0] = 1;
        s.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[1][0] = 0;
        s.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//========================================================//
function superiorDireito() {
    let sD = document.getElementById("sD");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[2][0] = 1;
        sD.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[2][0] = 0;
        sD.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//=========================================================//
function esquerda() {
    let e = document.getElementById("e");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[0][1] = 1;
        e.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[0][1] = 0;
        e.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//==========================================================//
function meio() {
    let m = document.getElementById("m");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[1][1] = 1;
        m.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[1][1] = 0;
        m.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//========================================================//
function direita() {
    let d = document.getElementById("d");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[2][1] = 1;
        d.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[2][1] = 0;
        d.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//=========================================================//
function inferiorEsquerdo() {
    let iE = document.getElementById("iE");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[0][2] = 1;
        iE.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[0][2] = 0;
        iE.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//=========================================================//
function inferior() {
    let i = document.getElementById("i");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[1][2] = 1;
        i.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[1][2] = 0;
        i.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    }
}

//=========================================================//
function inferiorDireito() {
    let iD = document.getElementById("iD");
    let paragrafo = document.getElementById("mensagem");
    
    if (jogador == 1) {
        coluna[2][2] = 1;
        iD.value = "X";
        verificar();
        jogador = 0;
        paragrafo.innerText = (`${jogador2}, é a sua vez`);
    }
    else if (jogador == 0) {
        coluna[2][2] = 0;
        iD.value = "O";
        verificar();
        jogador = 1;
        paragrafo.innerText = (`${jogador1}, é a sua vez`);
    } 
}