function ex1() {
    var quantidade = Number(prompt("Quantas notas você vai digitar?"));
    var total = 0;

    for (i = 1 ; i <= quantidade ; i++) {
        var nota = Number(prompt("Qual a nota?"));
        total += nota;
    }
    var média = total / quantidade
    alert (`A média é ${média}`);
}

//--------------------------------------------------------------------//
function ex2() {
    var acumulador = "";
    var total = 0

    for (i = 1 ; i <= 5 ; i++) {
        var num = Number(prompt("Digite um número"));
        total = num * num

        if (i < 4) {
            acumulador += total + ","
        }
        else {
            acumulador += total
        }
    }
    alert(acumulador)
}

//--------------------------------------------------------------------//
var ex = (prompt("Qual é o ex?"));

if (ex == "ex1") {
    ex1();
}
else if (ex == "ex2") {
    ex2();
}
else if (ex == "ex3") {
    ex3();
}