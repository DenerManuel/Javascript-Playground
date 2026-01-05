let objeto = {
    num: "",
    valor1: 0,
    valor2: 0,
}
var operador;
var parágrafo;
var Mais = false;
var Menos = false;
var Vezes = false;
var Divisão = false;


function um() {
    objeto.num += "1";
    parágrafo = document.getElementById("resultado").innerText += "1";
    return objeto;
}

//====================================================================//
function dois() {
    objeto.num += "2";
    parágrafo = document.getElementById("resultado").innerText += "2";
    return objeto;
}

//====================================================================//
function três() {
    objeto.num += "3";
    parágrafo = document.getElementById("resultado").innerText += "3";
    return objeto;
}

//====================================================================//
function quatro() {
    objeto.num += "4";
    parágrafo = document.getElementById("resultado").innerText += "4";
    return objeto;
}

//====================================================================//
function cinco() {
    objeto.num += "5";
    parágrafo = document.getElementById("resultado").innerText += "5";
    return num;
}

//====================================================================//
function seis() {
    objeto.num += "6";
    parágrafo = document.getElementById("resultado").innerText += "6";
    return num;
}

//====================================================================//
function sete() {
    objeto.num += "7";
    parágrafo = document.getElementById("resultado").innerText += "7";
    return num;
}

//====================================================================//
function oito() {
    objeto.num += "8";
    parágrafo = document.getElementById("resultado").innerText += "8";
    return num;
}

//====================================================================//
function nove() {
    objeto.num += "9";
    parágrafo = document.getElementById("resultado").innerText += "9";
    return num;
}

//====================================================================//
function zero() {
    objeto.num += "0";
    parágrafo = document.getElementById("resultado").innerText += "0";
    return num;
}
//===================================================================//
function ponto() {
    objeto.num += ".";
    parágrafo = document.getElementById("resultado").innerText += ".";    
}
//===================================================================//
function mais() {
    Mais = true;
    objeto.num = Number(objeto.num);
    objeto.valor1 = objeto.num;
    parágrafo = document.getElementById("resultado").innerText += "+";
    objeto.num = "";
    return objeto;
}

//====================================================================//
function menos() {
    Menos = true;
    objeto.num = Number(objeto.num);
    objeto.valor1 = objeto.num;
    parágrafo = document.getElementById("resultado").innerText += "-";
    objeto.num = "";
    return objeto;
}

//====================================================================//
function vezes() {
    Vezes = true;
    objeto.num = Number(objeto.num);
    objeto.valor1 = objeto.num;
    parágrafo = document.getElementById("resultado").innerText += "x";
    objeto.num = "";
    return objeto;
}

//====================================================================//
function divisão() {
    Divisão = true;
    objeto.num = Number(objeto.num);
    objeto.valor1 = objeto.num;
    parágrafo = document.getElementById("resultado").innerText += "/";
    objeto.num = "";
    return objeto;
}

//====================================================================//

//====================================================================//
function igual() {
    objeto.num = Number(objeto.num);
    objeto.valor2 = objeto.num;

    if (Mais == true) {
        Mais = false;
        parágrafo = document.getElementById("resultado").innerText = (objeto.valor1 + objeto.valor2);
        objeto.num = (objeto.valor1 + objeto.valor2);
        return objeto;
    }
    else if (Menos == true) {
        Menos = false;
        parágrafo = document.getElementById("resultado").innerText = (objeto.valor1 - objeto.valor2);
        objeto.num = (objeto.valor1 - objeto.valor2);
        return objeto;
    }
    else if (Vezes == true) {
        Vezes = false;
        parágrafo = document.getElementById("resultado").innerText = (objeto.valor1 * objeto.valor2);
        objeto.num = (objeto.valor1 * objeto.valor2);
        return objeto;
    }
    else if (Divisão == true) {
        Divisão = false;
        parágrafo = document.getElementById("resultado").innerText = (objeto.valor1 / objeto.valor2);
        objeto.num = (objeto.valor1 / objeto.valor2);
        return objeto;
    }
}

//=============================================================================//
