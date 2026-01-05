function e1() {
var quantidade = Number(prompt("Quantas notas você vai colocar?"));
var resultado = 0

for (i = 1 ; i <= quantidade ; i++) {
    var nota = Number(prompt("Qual a nota?"));
    resultado = resultado + nota
}
var média = resultado / quantidade

alert(`A média dessas notas é ${média}`)
}
//-----------------------------------------------------------------//

function e2() {
    var num1 = Number(prompt("Escolha o primeiro número"));
    var num2 = Number(prompt("Escolha o segundo número"));
    var num3 = Number(prompt("Escolha o terceiro número"));
    var num4 = Number(prompt("Escolha o quarto número"));
    var num5 = Number(prompt("Escolha o quinto número"));

    alert(`${num1} ao quadrado é igual a ${num1 * num1}`);
    alert(`${num2} ao quadrado é igual a ${num2 * num2}`);
    alert(`${num3} ao quadrado é igual a ${num3 * num3}`);
    alert(`${num3} ao quadrado é igual a ${num4 * num4}`);
    alert(`${num3} ao quadrado é igual a ${num5 * num5}`);

}
//---------------------------------------------------------//

function e3() { 
    var num1 = Number(prompt("Escolha o primeiro número"));
    var num2 = Number(prompt("Escolha o segundo número"));
    var num3 = Number(prompt("Escolha o terceiro número"));
    var num4 = Number(prompt("Escolha o quarto número"));
    var num5 = Number(prompt("Escolha o quinto número"));

    var max = Math.max(num1, num2, num3, num4, num5);

    alert(`O maior número entre eles é o ${max}`);
}
//---------------------------------------------------------//

function e4() {
    var quantidade = Number(prompt("Quanta idades você vai por?"));

    for (i = 1 ; i <= quantidade ; i++) {
        var idade = Number(prompt("Qual a idade?"));
    }
    
    if (idade >= 18) {
        alert("É maior de idade");
    }
    if (idade < 18) {
        alert("É menor de idade");
    }

}

var exercicio = prompt("Qual exercício você quer?");

if (exercicio == "exercicio1") {
    e1();
}
else if (exercicio == "exercicio2") {
    e2();
}
else if (exercicio == "exercicio3") {
    e3();
}
else if (exercicio == "exercicio4") {
    e4();
}