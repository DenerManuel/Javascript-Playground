// Lista de Exercícios do 1° Bimestre //


// Funções

function soma(valor1, valor2, operacao) {
    if (operacao == "+") {
        return (valor1 + valor2);
    }
    else if (operacao == "-") {
        return (valor1 - valor2);
    }
    else if (operacao == "*") {
        return (valor1 * valor2);
    }
    else if (operacao == "/") {
        if (valor2 != 0) {
            return (valor1 / valor2);
        }
    }
}

function comparar(valor1, valor2, tipo) {
    if (tipo == "maior") {
        if (valor1 > valor2) {
            return (valor1);
        }
        else {
            return (valor2);
        }
    }
    else if (tipo == "menor") {
        if (valor1 < valor2) {
            return (valor1);
        }
        else {
            return (valor2);
        }
    }
    else if (tipo == "igual") {
        if (valor1 == valor2) {
            return ("São iguais");
        }
        else {
            return ("Não são iguais");
        }
    }
}

function parImpar(valor, tipo) {
    if (tipo == "par") {
        if (valor % 2 == 0) {
            alert("É par");
        }
        else {
            alert("Não é par");
        }
    }
    else if (tipo == "impar") {
        if (valor % 2 == 1) {
            alert("É ímpar");
        }
        else {
            alert("Não é ímpar");
        }
    }
} 
// Digite o exercício

let exercicio = prompt("Digite o exercício");

if (exercicio == "1a") {
    alert("Função para retornar o número maior entre dois números.");
    ex1a();
} 
else if (exercicio == "1b") {
    alert("Função para verificar se um número é par.");
    ex1b();
}
else if (exercicio == "1c") {
    alert("Função para verificar se um número é ímpar.");
    ex1c();
}
else if (exercicio == "1d") {
    alert("Função para verificar se dois números são iguais.");
    ex1d();
}

//============================================//

// Exercício 1a: Função para retornar o número maior entre dois números.

function ex1a() { 
    const num = Number(prompt("Digite um número"));
    const num2 = Number(prompt("Digite outro número"));

    alert(comparar(num, num2, "maior"));
}

//======================================================//

// Exercício 1b: Função para verificar se um número é par.

function ex1b() { 
    const num = Number(prompt("Digite um número"));

    alert(parImpar(num, "par"));
}

//=================================================//

// Exercício 1c: Função para verificar se um número é ímpar.

function ex1c() { 
    const num = Number(prompt("Digite um número"));

    alert(parImpar(num, "impar"));
}

//=================================================//

// Exercício 1d: Função para verificar se dois números são iguais.

function ex1d() {
    const num = Number(prompt("Digite um número"));
    const num2 = Number(prompt("Digite outro número"));

    alert(comparar(num, num2, "igual"))
}

//=====================================================//
function ex1e() { // Exercício 1e
    const num = Number(prompt("Digite um número"));

    if (num % 2 == 0 && num % 10 == 0) {
        alert("Esse número é divisível por 2 e por 10");
    }
    else {
        alert("Esse número não é divisível por 2 e por 10");
    }
}

//==========================================================//
function ex1f() { // Exercício 1f
    const num = Number(prompt("Digite um número"));

    if (num % 11 == 0 || num % 13 == 0) {
        if (num % 11 == 0) {
            alert("Esse número é divisível por 11");
        }
        else if (num % 13 == 0) {
            alert("Esse número é divisível por 13");
        }
        else {
            alert("Esse número não é divisível por 11 e por 13");
        }
    }
}

//================================================================//
function ex2() { // Exercício 2
    const turno = prompt("Em qual turno você estuda? M (Matutino), V (Vespertino) ou N (Noturno)");

    if (turno == "M" || turno == "m") {
        alert("Bom dia!");
    }
    else if (turno == "V" || turno == "v") {
        alert("Boa tarde!");
    }
    else if (turno == "N" || turno == "n") {
        alert("Boa noite!");
    }
    else {
        alert("Valor inválido!");
    }
}

//=================================================================================================//
function ex3() { // Exercício 3
    const sexo = prompt("Digite um sexo: F ou M");

    if (sexo == "F" || sexo == "f") {
        alert("Feminino");
    }
    else if (sexo == "M" || sexo == "m") {
        alert("Masculino");
    }
    else {
        alert("Valor inválido!");
    }
}

//================================================//
function ex4() { // Exercício 4
    const dividendo = Number(prompt("Digite um número"));
    const divisor = Number(prompt("Digite outro número"));

    if (divisor == 0) {
        alert("Divião por 0");
    }
    else {
        alert(`${dividendo} / ${divisor} = ${dividendo / divisor}`);
    }
}

//==================================================================//
function ex5() { // Exercício 5
    const ano = Number(prompt("Digite um ano"));

    if (ano % 400 || (ano % 4 == 0 && ano % 100 != 0)) {
        alert("Esse ano é bissexto");
    }
    else {
        alert("Esse ano é bissexto");
    }
}

//======================================================//
function ex6() { // Exercício 6
    const num = Number(prompt("Digite um número"));
    const num2 = Number(prompt("Digite outro número"));
    const operador = prompt("Digite o operador: +, -, * ou /");

    if (operador == "/" && num2 == 0) {
        alert("Divisão por 0");
    }
    else {
        if (operador == "+") {
            alert(`${num} + ${num2} = ${num} + ${num2}`);
        }
        else if (operador == "-") {
            alert(`${num} - ${num2} = ${num} - ${num2}`);
        }
        else if (operador == "*") {
            alert(`${num} x ${num2} = ${num} * ${num2}`);
        }
        else if (operador == "/") {
            alert(`${num} / ${num2} = ${num} / ${num2}`);
        }
        else {
            alert("Operador inválido");
        }
    }
}

//============================================================//
function ex7() { // Exercício 7
    const num = Number(prompt("Digite um número"));
    const num2 = Number(prompt("Digite outro número"));
    const num3 = Number(prompt("Digite mais um número"));
    let maior = num;
    let vetor = [num2, num3];

    for (let i = 1 ; i < vetor.length ; i++) {
        if (vetor[i] > maior) {
            maior = vetor[i];
        }
    }
    alert(`O maior número é o ${maior}`);
}

//========================================================//
function ex8() { // Exercício 8
    const preço = Number(prompt("Digite um preço"));
    const preço2 = Number(prompt("Digite outro preço"));
    const preço3 = Number(prompt("Digite mais um preço"));
    let menor = preço;
    let vetor = [preço2, preço3];

    for (let i = 1 ; i < vetor.length ; i++) {
        if (vetor[i] < menor) {
            menor = vetor[i];
        }
    }
    alert(`O menor preço é o ${menor}`);
}

//==========================================================//
function ex9() { // Exercício 9
    const investimento = Number(prompt("Digite o valor do investimento"));

    if (investimento <= 2000) {
        alert(`A taxa de correção é R$ ${investimento * 0.1}`);
    }
    else if (investimento > 2000 && investimento <= 5000) {
        alert(`A taxa de correção é R$ ${investimento * 0.12}`);
    }
    else if (investimento > 5000) {
        alert(`A taxa de correção é R$ ${investimento * 0.13}`);
    }
}

//=========================================================================//
function ex10() { // Exercício 10
    let salário = Number(prompt("Digite o valor do salário"));

    if (salário <= 1200) {
        salário += (salário * 0.1)
        alert(`O novo salário é ${salário}`);
    }
    else if (salário > 1200 && salário <= 3000) {
        salário += (salário * 0.07);
        alert(`O novo salário é ${salário}`);
    }
}