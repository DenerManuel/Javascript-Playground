function ex1a() {
    var num = 0;
    var maior = num;

    for (i = 1 ; i <= 10 ; i++) {
        num = Number(prompt("Digite um número"));
        
        if (num > maior) {
            maior = num;
        }
    }
    alert(`O maior entre esses números é o ${maior}`);
}

//====================================================//
function ex1b() {
    var num = Number(prompt("Digite um número"));
    var maior1 = num
    var maior2 = 0

    for (i = 1 ; i < 10 ; i++) {
        num = Number(prompt("Digite um número"));

        if (num > maior1) {
            maior2 = maior1
            maior1 = num
        }
        else if (num > maior2 && num < maior1) {
            maior2 = num
        }
    }
    alert(`O primeiro maior número é o ${maior1} e o segundo maior número é o ${maior2}.`)
}

//=======================================================================================//
function ex1c() {
    var acumulador = 0;

    for (i = 1 ; i <= 10 ; i++) {
        num = Number(prompt("Digite um número"));
        acumulador = acumulador + num;
    }
    var média = acumulador / 10;
    alert(`A média desses números é ${média}`);
}

//==============================================//
function ex2() {
    var num = Number(prompt("Digite um número"));
    var mensagem = "";
    for (i = 0 ; i <= num ; i++) {
        if (i % 2 != 0) {
            mensagem += i + ",";
        }
    }
    alert(mensagem);
}

//===============================================//
function ex3() {
    var mensagem = 0;

    for (i = 1 ; i <= 500 ; i++) {
        if ((i % 2 != 0) && (i % 3 == 0)) {
            mensagem += i;
        } 
    }
    alert(mensagem);
}

//=========================================//
function ex4() {
    var altura = Number(prompt("Digite um número"));
    var maior = altura;
    var menor = altura;

    for (i = 1 ; i < 15 ; i++) {
        altura = Number(prompt("Digite um número"));

        if (altura > maior) {
            maior = altura;
        }
        else if (altura < menor) {
            menor = altura;
        }        
    }
    alert(`A maior altura é ${maior} e a menor altura é ${menor}`);
}

//================================================================//
function ex5() {
    var num = Number(prompt("Digite um número"));
    var acumulador = 0;

    for (i = 1 ; i <= num ; i++) {
        acumulador += i;
    }
    alert(`O resultado obtido foi ${acumulador}`);
}

//===============================================//
function ex6() {
    var x = Number(prompt("Digite o valor de x"));
    var y = Number(prompt("Digite o valor de y"));
    var total = x ** y;

    alert(`${x} elevado a ${y} é igual a ${total}`);
}

//=================================================//
function ex7() {
    var A = Number(prompt("Digite um número"));
    var resultado = 0;
    var mensagem = A;
    var calc = 1;

    for (i = 1 ; i <= A ; i++) {
        calc *= i;
    }
    resultado = calc;

    for (i = A - 1 ; i >= 1 ; i--) {
        mensagem += `X${i}`;
    }
    alert(`${A}! = ${mensagem} = ${calc}`);
}

//=============================================//
function ex8() {
    var dataAntiga = Number(prompt("Digite uma data antiga"));
    var dataNova = Number(prompt("Digite a data recente"));
    var quantidade = 0;

    for (i = dataAntiga ; i <= dataNova ; i++) {
        if ((i % 400 == 0)  || (i % 4 == 0 && i % 100 != 0)) {
            quantidade++;
        }
    }
    if (quantidade == 0) {
        alert(`Entre a data ${dataAntiga} e ${dataNova}, não tem nenhum ano bissexto`);
    }
    else if (quantidade == 1) {
        alert(`Entre a data ${dataAntiga} e ${dataNova}, tem 1 ano bissexto`);
    }
    else {
        alert(`Entre a data ${dataAntiga} e ${dataNova}, tem ${quantidade} anos bissextos`);
    }
}

//=========================================================================================//
function ex9() {
    var num = Number(prompt("Digite um número"));
    var divisores = 1;
    var mensagem = 1;

    for (i = 2 ; i < num ; i++) {
        if (num % i == 0) {
            divisores = divisores + i;
            mensagem = (`${mensagem} +  ${i}`);
        }
    }
    if (num == 1 || num == 0) {
        alert(`O ${num} não é um número perfeito`);
    }
    else if (divisores == num) {
        alert(`O ${num} é um número perfeito, pois ${mensagem} = ${num}`);
    }
    else {
        alert(`O ${num} não é um número perfeito`);
    } 
} 

//=======================================================================//
function ex10() {
    var c1 = 0;
    var c2 = 0;
    var c3 = 0;
    var c4 = 0;
    var nulo = 0;
    var voto = 0;

    for (i = 1 ; i <= 30 ; i++) {
        voto = Number(prompt("Qual o seu voto?"));

        if (voto == 1) {
            c1++;
        }
        else if (voto == 2) {
            c2++;
        }
        else if (voto == 3) {
            c3++;
        }
        else if (voto == 4) {
            c4++;
        }
        else if (voto == 5) {
            nulo++;
        }
    }
    alert(`O candidato 1 teve ${c1} votos.`);
    alert(`O candidato 2 teve ${c2} votos.`);
    alert(`O candidato 3 teve ${c3} votos.`);
    alert(`O candidato 4 teve ${c4} votos.`);
    alert(`Teve ${nulo} votos nulo.`);
}

//===========================================//
function ex11() {
    var idade = Number(prompt("Qual a idade?"));
    var salário = Number(prompt("Qual o salário?"));
    var maior = idade;
    var menor = idade;
    var pessoas = salário;
    var quantidade = 0;

    if (idade < 30 && salário <= 100) {
        quantidade++;
    }

    for (i = 1 ; i <= 9 ; i++) {
        idade = Number(prompt("Qual a idade?"));
        salário = Number(prompt("Qual o salário?"));

        pessoas += salário;

        if (idade > maior) {
            maior = idade;
        }
        else if (idade < menor) {
            menor = idade;
        }
    }
    var média = pessoas / 10
    alert(`A média de salário do grupo é ${média}.`);
    alert(`A maior idade do grupo é ${maior} e a menor idade é ${menor}.`);
    
    if (quantidade == 0) {
        alert("Nenhuma pessoa tem menos de 30 anos e com salário de até 100 reais");
    }
    else if (quantidade == 1) {
        alert("Uma epssoa tem menos de 30 anos e com salário de até 100 reais");
    }
    else {
        alert(`${quantidade} pessoas tem menos de 30 anos e com salário de até 100 reais.`);
    }
}

//==========================================================================================//
function ex12() {
    var olhos = prompt("Qual a cor do olho? azul, verde ou castanho?");
    var cabelo = prompt("Qual a cor do cabelo? loiro, castanho ou preto?");
    var idade = Number(prompt("qual a idade"));
    var maior = idade;
    var quantidade = 0;

    if (olhos == "castanho" && cabelo == "castanho" && idade >= 18 && idade <= 35) {
        quantidade++;
    }
    for (i = 1 ; i <= 19 ; i++) {
        olhos = prompt("Qual a cor do olho? azul, verde ou castanho?");
        cabelo = prompt("Qual a cor do cabelo? loiro, castanho ou preto?");
        idade = Number(prompt("qual a idade"));

        if (idade > maior) {
            maior = idade;
        }

        if (olhos == "castanho" && cabelo == "castanho" && idade >= 18 && idade <= 35) {
            quantidade++;
        }
    }
    alert(`A maior idade entre eles é ${maior}.`);
    
    if (quantidade == 0) {
        alert("Nenhuma pessoa tem entre 18 e 35 anos e tem olhos e cabelo castanho.");
    }
    else if (quantidade == 1) {
        alert("1 pessoa tem entre 18 e 35 anos e tem olhos e cabelo castanho.");
    }
    else {
        alert(`${quantidade} pessoas tem entre 18 e 35 anos e tem olhos e cabelo castanho.`);
    }
}

//===========================================================================================//
function ex13() {
    var num = 1;
    var quantidade = 0;
    var soma = 0;

    while (num != 0) {
        num = prompt("Digite um número");

        if (num % 2 == 0) {
            soma += num;
            quantidade++;
        }
    }
    alert(soma / quantidade);
}

//=======================================//
function ex14() {
    var chico = 150;
    var ze = 110;
    var ano = 0;

    while (ze <= chico) {
        chico += 2;
        ze += 3;
        ano++;
    }
    alert(`Serão necesários ${ano} anos.`);
}

//=========================================//
function ex15() {
    var investimento = Number(prompt("Qual o valor do investimento por mês?"));
    var juros = Number(prompt("Qual é o valor dos juros mensais?"));
    var saldo = investimento;
    var confirmacao = "S";
    var ano = 0;

    while (confirmacao == "S") {
        for (i = 2 ; i <= 12 ; i++) {
            saldo += (saldo * (juros / 100));
            saldo += investimento;
        }
        ano++;
        
        if (ano == 1) {
            alert(`Saldo do investimento após 1 ano: R$ ${saldo.toFixed(2)}`);
        }
        else {
            alert(`Saldo do investimento após ${ano} anos: R$ ${saldo.toFixed(2)}`);
        }
        confirmacao = prompt("Deseja processar mais um ano? (S/N)");
    }
}

//==================================================================================//
function ex16() {
    var investimento = Number(prompt("Qual o valor do investimento?"));
    var juros = Number(prompt("Qual o valor dos juros mensais?"));
    var saldo = investimento;
    var ano = 0;

    while (saldo < (investimento * 2)) {
        for (i = 2 ; i <= 12 ; i++) {
            saldo += (saldo * (juros / 100));
        }
        ano++;
    }
    alert(`Serão necessários ${ano} anos para o saldo ser o dobro do valor do investimento`);
}

//======================================================================//
var lista = prompt("Qual exercício você vai fazer? Exemplo, ex1a, ex1b, ex1c, ex2, etc");

if (lista == "ex1a") {
    ex1a();
}
else if (lista == "ex1b") {
    ex1b();
}
else if (lista == "ex1c") {
    ex1c();
}
else if (lista == "ex2") {
    ex2();
}
else if (lista == "ex3") {
    ex3();
}
else if (lista == "ex4") {
    ex4();
}
else if (lista == "ex5") {
    ex5();
}
else if (lista == "ex6") {
    ex6();
}
else if (lista == "ex7") {
    ex7();
}
else if (lista == "ex8") {
    ex8();
}
else if (lista == "ex9") {
    ex9();
}
else if (lista == "ex10") {
    ex10();
}
else if (lista == "ex11") {
    ex11();
}
else if (lista == "ex12") {
    ex12();
}
else if (lista == "ex13") {
    ex13();
}
else if (lista == "ex14") {
    ex14();
}
else if (lista == "ex15") {
    ex15();
}
else if (lista == "ex16") {
    ex16();
}

//=====================================================================================//