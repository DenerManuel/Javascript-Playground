function ex1() {
    var num = Number(prompt("Digite um número de zero a dez."));

    while (num < 0 || num > 10) {
        num = Number(prompt("valor inválido."));
    }
}

//==============================================================//
function ex4() {
    var A = 80000;
    var B = 200000;
    var ano = 0;

    while (A <= B) {
        A += (A * (3 / 100));
        B += (B * (1.5 / 100));
        ano++;
    }
    alert(`Levará ${ano} anos para a população do país A ultrapassar a população do país B.`);
}

//=============================//
function ex5() {
    var A = Number(prompt("Quantos habitantes tem no país A"));
    var B = Number(prompt("Quantos habitantes tem no país B"));
    var crescimentoA = Number(prompt("Qual a taxa de crescimento anual do país A?"));
    var crescimentoB = Number(prompt("Qual a taxa de crescimento anual do país B?"));
    var ano = 0;

    while (A >= B || crescimentoA <= crescimentoB) {
        if (A >= B) {
            A = Number(prompt("Quantidade de habitantes inválida."));
        }
        if (crescimentoA <= crescimentoB) {
            crescimentoA = Number(prompt("Taxa de crescimento inválida."));
        }
    }

    while (A <= B) {
        A += (A * (crescimentoA / 100));
        B += (B * (crescimentoB / 100));
        ano++
    }
    alert(`Levará ${ano} anos para a população do país A ultrapassar a população do país B.`);
}

//===================================================================================//
function ex6() {
    var abaixo = "";
    var doLado = "";
   
    for (i = 1 ; i <= 20 ; i++) {
        if (i < 20) {
            abaixo += (`${i}\n`);
            doLado += (`${i}, `);
        }
        else {
            abaixo += (i);
            doLado += (i);
        }
    }
    alert(abaixo);
    alert(doLado);
}

//===============================//
function ex7() {
    var num = Number(prompt("Digite um número"));
    var maior = num;

    for (i = 1 ; i <= 4 ; i++) {
        num = Number(prompt("Digite um número"));

        if (num > maior) {
            maior = num;
        }
    }
    alert(`O maior número é o ${maior}`);
}

//===============================================//
function ex8() {
    var num = Number(prompt("Digite um número"));
    var soma = num;
    var media = num;

    for (i = 1 ; i <= 4 ; i++) {
        num = Number(prompt("Digite um número"));
        soma += num;
        media += num;
    }
    alert(`A soma desses números é ${soma}`);
    alert(`A média desses números é ${media / 5}`);
}

//=================================================//
function ex9() {
    var impar = "";

    for (i = 2 ; i <= 49 ; i++) {
        if (i % 2 == 1) {
            if (i < 49) {
                impar += (`${i}, `);
            }
            else {
                impar += (i);
            }
        }
    }
    alert(impar);
}

//===================================//
function ex10() {
    var num1 = Number(prompt("Digite o primeiro número"));
    var num2 = Number(prompt("Digite o segundo número"));
    var inteiro = ""

    for (i = (num1 + 1) ; i < num2 ; i++) {
        if (i < (num2 - 1)) {
            inteiro += (`${i}, `);
        }
        else {
            inteiro += (i);
        }
    }
    alert(inteiro);
}

//========================================================//
function ex12() {
    var num = Number(prompt("Digite um número."));
    var tabuada = (`Tabuada de ${num}: \n`);

    for (i = 1 ; i <= 10 ; i++) {
        if (i < 10) {
            tabuada += (`${num} X ${i} = ${num * i} \n`);
        }
        else {
            tabuada += (`${num} X ${i} = ${num * i}`);
        }
    }
    alert(tabuada);
}

//=======================================================//
function ex13() {
    var base = Number(prompt("Digite a base."));
    var expoente = Number(prompt("Digite o expoente."));
    var resultado = base;

    if (expoente == 0) {
        alert("0");
    }
    else {
        for (i = 1 ; i <= (expoente - 1) ; i++) {
            resultado *= base;
        }
        alert(resultado);
    }    
}

//======================================================//
function ex14() {
    var num = 0;
    var par = 0;
    var impar = 0;

    for (i = 1 ; i <= 10 ; i++) {
        num = Number(prompt("Digite um número"));

        if (num % 2 == 0) {
            par++;
        }
        else {
            impar++;
        }
    }
    alert(`A quantidade de pares é ${par}`);
    alert(`A quantidade de ímpares é ${impar}`);
}


//===============================================//
function ex15() {
    var num1 = 0;
    var num2 = 1;
    var fibonacci = (`1, 1, `);
    var soma = 0

    for (i = 1 ; i <= 90 ; i++) {
        soma = num1 + num2;
        num1 = num2;
        num2 = soma;

        if (i < 90) {
            fibonacci += (`${num1 + num2}, `);
        }
        else {
            fibonacci += (`${num1 + num2}`);
        }    
    }
    alert(fibonacci)
}

//============================================//
/*function ex16() {
    var num1 = 0;
    var num2 = 1;
    var fibonacci = (`1, 1, `);
    var soma = 0
    var verificação = 0

    while (verificação != 377) {
        soma = num1 + num2;
        num1 = num2;
        num2 = soma;
        verificação = num1 + num2
        fibonacci += (`${num1 + num2}, `);
        
    }
    alert(fibonacci)
}*/ //Não sei fazer.

//================================================//
function ex17() {
    var num = Number(prompt("Digite um número"));
    var texto = (`${num}! = ${num}.`);
    var resultado = num;

    for (i = (num - 1) ; i >= 1 ; i--) {
        if (i > 1) {
            texto += (`${i}.`);
        }
        else {
            texto += (`${i}`);
        }
        resultado *= i;     
    }
    alert(`${texto} = ${resultado}`)
}

//===============================================//
function ex18() {
    var quantidade = Number(prompt("Quantos números você vai digitar?"));
    var N = Number(prompt("Digite um número"));
    var maior = N;
    var menor = N;
    var média = N;

    for (i = 1 ; i <= (quantidade - 1) ; i++) {
        N = Number(prompt("Digite um número"));

        if (N > maior) {
            maior = N;
        }
        else if (N < menor) {
            menor = N;
        }
        média += N;
    }
    alert(`O menor valor é ${menor}`);
    alert(`O maior valor é ${maior}`);
    alert(`A média dos valores é ${média / quantidade}`);
}

//======================================================================//
function ex19() {
    var quantidade = Number(prompt("Quantos números você vai digitar?"));
    var N = Number(prompt("Digite um número entre 0 e 1000."));
    
    while (N <= 0 || N >= 1000) {
        N = Number(prompt("Valor inválido, digite apenas números entre 0 e 1000."));
    }
    var maior = N
    var menor = N
    var média = N
    
    for (i = 1 ; i <= (quantidade - 1) ; i++) {
        N = Number(prompt("Digite um numero entre 0 e 1000"));

        while (N <= 0 || N >= 1000) {
            N = Number(prompt("Valor inválido, digite apenas números entre 0 e 1000."));
        }

        if (N > maior) {
            maior = N;
        }
        else if (N < menor) {
            menor = N;
        }
        média += N;
    }
    alert(`O menor valor é ${menor}`);
    alert(`O maior valor é ${maior}`);
    alert(`A média dos valores é ${média / quantidade}`);
}

//======================================================================================//
function ex20() {
    var num = Number(prompt("Digite um número inteiro menor que 16."));

    while (num < 16) {
        var texto = (`${num}! = ${num}.`);
        var resultado = num;

        for (i = (num - 1) ; i >= 1 ; i--) {
            if (i > 1) {
                texto += (`${i}.`);
            }
            else {
                texto += (`${i}`);
            }
            resultado *= i;     
        }
        alert(`${texto} = ${resultado}`);
    }    
}

//======================================================================//
function ex21() {
    var num = Number(prompt("Digite um número"));
    var acumulador = 0;

    for (i = num ; i >= 1 ; i--) {
        if (num % i == 0) {
            acumulador++
        }
    }
    if (acumulador == 2) {
        alert("Esse número é primo.");
    }
    else {
        alert("Esse número não é primo");
    }
}

//==============================================================//
function ex22() {
    var num = Number(prompt("Digite um número"));
    var acumulador = 0;
    var divisíveis = "";

    for (i = num ; i >= 1 ; i--) {
        if (num % i == 0) {
            acumulador++
        }
        if (i > 1 && num % i == 0) {
            divisíveis += (`${i}, `);
        }
        else if (i == 1) {
            divisíveis += i
        }
    }
    if (acumulador == 2) {
        alert("Esse número é primo.");
    }
    else {
        alert(`Ele é divisível por ${divisíveis}`);
    }
}

//============================================================//
function ex23() {
    var num = Number(prompt("Digite um número."));
    var divisores = 0;
    var divisões = 0;
    var primo = "";

    for (a = 2 ; i < num ; i++) {
        for (i = a ; i >= 1 ; i--) {
            if (a % i == 0) {
                acumulador++;
                divisões++;
            }
        }

        if (acumulador == 2) {
            if (a < (num - 1)) {
                primo += (`${a}, `);
            }
            else {
                primo += a;
            } 
        }
    }
    alert(primo);
    alert(divisões);
}   

//===============================================//
function ex24() {
    var quantidade = Number(prompt("Quantas notas você vai digitar?"));
    var nota = 0;
    var média = 0;
    
    for (i = 1 ; i <= quantidade ; i++) {
        nota = Number(prompt("Digite uma nota"));
        média += nota;
    }
    alert(`A média dessas notas é ${média / quantidade}`);
}

//===============================================//
function ex25() {
    var quantidade = Number("Quantas pessoas?");
    var idade = 0;
    var média = 0;

    for (i = 1 ; i <= quantidade ; i++) {
        idade = Number(prompt("Digite a idade"));
        média += idade
    }

    if ((média / quantidade) > 0 && (média / quantidade) <= 25) {
        alert("Essa turma é jovem");
    }
    else if ((média / quantidade >= 26) && (média / quantidade) <= 60) {
        alert("Essa turma é adulta");
    }
    else {
        alert("Essas turmas é idosa");
    }
}

//=======================================================================//
function ex26() {
    var quantidade = Number(prompt("Quantos eleitores?"));
    var c1 = 0;
    var c2 = 0;
    var c3 = 0;
    var voto = 0;
    
    for (i = 1 ; i <= quantidade ; i++) {
        voto = Number(prompt("Para quem é o voto? 1,2 ou 3?"));

        while (voto != 1 || voto != 2 || voto != 3) {
            voto = Number(prompt("Voto inválido, digite 1,2 ou 3."));
        } 

        if (voto == 1) {
            c1++;
        }
        else if (voto == 2) {
            c2++;
        }
        else if (voto == 3) {
            c3++;
        }
    }
    
    alert(`O candidato 1 teve ${c1} votos`);
    alert(`O candidato 2 teve ${c2} votos`);
    alert(`O candidato 3 teve ${c3} votos`);
}

//=======================================================================//
function ex27() {
    var turmas = Number(prompt("Qual a quantidade de turmas?"));
    var alunos = 0;
    var média = 0;

    for (i = 1 ; i <= turmas ; i++) {
        alunos = Number(prompt("Digite a quantidades de alunos da turma, com um limite de 40 alunos."));

        while (alunos > 40) {
            alunos = Number(prompt("Digite um número menor que 40."));
        }
        média += alunos;
    }
    alert(`A média é ${média}`);
}

//======================================================================================================//
/*function ex28() { // Não entendi o exercício
    var CDs = Number(prompt("Digite a quantidade de CDs."));
    var valor = Number(prompt("Qual o valor de cada CD?"));
}*/

//==========================================================================================//
function ex29() {
    var texto = (`Loja  Quase  Dois  -  Tabela  de  preços\n`);
    var valor = 1.99;

    for (i = 1 ; i <= 50 ; i++) {
        if (i < 50) {
            texto += (`${i}  -  R$  ${valor * i}\n`);
        }
        else {
            texto += (`${i}  -  R$  ${valor * i}`);
        }
    }
    alert(texto);
}

//=============================================================//
function ex30() {
    var preço = Number(prompt("Qual o preço do pão?"));
    var texto = (`Panificadora Ora Pães Pães  -  Tabela de preços\n`);
    
    for (i = 1 ; i <= 50 ; i++) {
        if (i < 50) {
            texto += (`${i}  -  R$  ${preço * i}\n`);
        }
        else {
            texto += (`${i}  -  R$  ${preço * i}`);
        }
    }
    alert(texto);
}

//====================================================================//
function ex31() {
    var total = 0;
    var produto = 1;

    while (produto != 0) {
        produto = Number(prompt("Digite o valor do produto."));
        total += produto;
    }

    var dinheiro = Number(prompt(`O preço total é ${total}, quanto de dinheiro você vai dar?`));

    alert(`O seu troco é ${dinheiro - total}`);
}

//====================================================================//
function ex34() {
    var num = Number(prompt("Digite um número"));
    var divisores = 0;
    var texto = "";

    for (a = 1 ; a <= num ; a++) {
        for (i = a ; i >= 1 ; i--) {
            if (i > 1) {
                divisores++;
            }
        }
        
        if (divisores == 2) {
            if (a < num) {
                texto += (`${a}, `);
            }
            else {
                texto += a;
            }
        }
    }
    alert(texto);
}
 
//===============================================//
function ex35() {
    var num = Number(prompt("Digite um número"));
    var valorInicial = Number(prompt("Digite o valor inicial."));
    var valorFinal = Number(prompt("Digite o valor final."));
    var texto = ""

    while (valorFinal < valorInicial) {
        valorFinal = Number(prompt("Digite um valor maior que o valor inicial."));
    }

    for (i = valorInicial ; i <= valorFinal ; i++) {
        texto += (`${num}  X  ${i}  =  ${num * i}\n`);
    }
    alert(texto);
}

//================================================================================//
function ex36() {
    var altura = Number(prompt("Qual é a altura?"));
    var peso = Number(prompt("Qual é o peso?"));
    var alto = altura;
    var baixo = altura;
    var gordo = peso;
    var magro = peso;
    var mediaAltura = altura;
    var mediaPeso = peso;
    var qAltura = 1;
    var qPeso = 1;
    altura = Number(prompt("Qual é a altura?"));
    peso = Number(prompt("Qual é o peso?"));

    while (altura != 0 || peso != 0) {
        if (altura > alto) {
            alto = altura;
        }
        else if (altura < baixo) {
            baixo = altura;
        }
        mediaAltura += altura;
        qAltura++;

        if (peso > gordo) {
            gordo = peso;
        }
        else if (peso < magro) {
            magro = peso;
        }
        mediaPeso += peso;
        qPeso++;

        altura = Number(prompt("Qual é a altura?"));
        peso = Number(prompt("Qual é o peso?"));
    }
    alert(`O cliente mais alto tem ${alto} metros de altura.`);
    alert(`O cliente mais baixo tem ${baixo} metros de altura.`);
    alert(`O cliente mais gordo pesa ${gordo} quilogramas.`);
    alert(`O cliente mais magro pesa ${magro} quilogramas.`);
    alert(`A média das alturas é ${mediaAltura / qAltura} e a média de pesos é ${mediaPeso / qPeso}.`);
}

//=====================================================================================================//
function ex37() {
    var salário = 1000;

    for (i = 1996 ; i <= 2022 ; i++) {
        if (i = 1996) {
            salário += (salário * (1.5 / 100));
        }
        else {
            salário *= 2;
        }
    }
    alert(`O salário atual desse funcionário é ${salário}.`);
}

//===========================================================//
function ex375() {
    var salário = Number(prompt("Digite o salário."));

    for (i = 1996 ; i <= 2022 ; i++) {
        if (i = 1996) {
            salário += (salário * (1.5 / 100));
        }
        else {
            salário *= 2;
        }
    }
    alert(`O salário atual desse funcionário é ${salário}.`);
}

//===========================================================//
function ex38() {
    var nome = "";
    var veiculo = 0;
    var acidente = 0;
    var vetor = [];
    var maior = 0;
    var menor = 9999999999;
    var média = 0;
    var média2 = 0
    var cidade = {};
    var qntd = 0;
    var acuCMaior = "";
    var acuCMenor = "";
    var acuMaior = 0;
    var acuMenor = 0;
    
    for (i = 0 ; i <= 4 ; i++) {
        nome = prompt("Código da Cidade");
        veículo = Number(prompt("Número de Veículos de passeio"));
        média += veículo;
        acidente = Number(prompt("Número de acidentes de trânsito com vítimas"));

        if (veículo < 2000) {
            média2 += veículo
            qntd++
        }
        maior = acidente;
        menor = acidente;

        if (i == 0) {
            cidade = {
                código: (nome),
                veículos: (veículo),
                acidentes: (acidente),
                maiorA: (maior),
                menorA: (menor)
            }
            vetor.push(cidade);
            acuCMaior = (vetor[0].código);
            acuCMenor = (vetor[0].código);
            acuMaior = (vetor[0].maiorA);
            acuMenor = (vetor[0].menorA);            
        }
        else {
            if (maior > (vetor[i - 1].maiorA)) {
                cidade = {
                    código: (nome),
                    veículos: (veículo),
                    acidentes: (acidente),
                    maiorA: (maior)
                }
                acuCMaior = (vetor[i].código);
                acuMaior = (vetor[i].maiorA);
            }
            if (menor < (vetor[i - 1].menorA)) {
                cidade = {
                    código: (nome),
                    veículos: (veículo),
                    acidentes: (acidente),
                    menorA: (menor)
                }
                acuCMenor = (vetor[i].código);
                acuMenor = (vetor[i].menorA);
            }
        }

        
        vetor.push(cidade);
    }

    alert(`O maior índice é ${acuMaior} e pertence a cidade ${acuCMaior} e o menor índice é ${acuMenor} e pertence a cidade ${acuCMenor}`);

    alert(`A média de veículos nas 5 cidades juntas é ${média / 5}`);
    alert(`A média de acidentes de trânsito nas cidades com menos de 2000 veículos é ${média2 / qntd}`);
}

//=========================================================//


//======================================================//
function ex43() {
    var atleta = prompt("Qual o nome do ginasta?");

    if (atleta == null) {

    }
    else {
        var média = 0;
        var salto = Number(prompt("Qual é a distância do salto?"));
        var maior = salto;
        var menor = salto;
        var texto = (`Atleta:  ${atleta}\n\n1º Salto:  ${salto} m\n`);
        média += salto

        for (i = 2 ; i <= 5 ; i++) {
            salto = Number(prompt("Qual é a distância do salto?"));

            if (salto > maior) {
                maior = salto;
            }
            else if (salto < menor) {
                menor = salto;
            }
            if (i < 5) {
                texto += (`${i}º Salto:  ${salto} m\n`);
            }
            else {
                texto += (`${i}º Salto:  ${salto} m`);
            }
            média += salto;
        }
        alert(`${texto}\n\nMelhor salto:  ${maior} m\nPior salto:  ${menor} m\nMédia dos demais saltos:  ${((média - maior - menor) / 3).toFixed(1)}\n\nResultado final:\n${atleta}:  ${((média - maior - menor) / 3).toFixed(1)}`);
    }
}

//=================================================================================================================================================================================================================================//
function ex44() {
    var atleta = prompt("Qual o nome do ginasta?");
    var média = 0;
    var nota = Number(prompt("Qual é a nota?"));
    var maior = nota;
    var menor = nota;
    var texto = (`Atleta:  ${atleta}\nNota:  ${nota}\n`)
    média += nota;

    for (i = 1 ; i <= 6 ; i++) {
        nota = Number(prompt("Qual é a nota?"));

        if (nota > maior) {
            maior = nota;
        }
        else if (nota < menor) {
            menor = nota;
        }
        if (i < 6) {
            texto += (`Nota:  ${nota}\n`);
        }
        else {
            texto += (`Nota:  ${nota}`);
        }
        média += nota;
    }
    alert(`${texto}\n\nResultado final:\nAtleta:  ${atleta}\nMelhor nota:  ${maior}\nPior nota:  ${menor}\nMédia: ${(média - maior - menor) / 5}`);
}

//================================================================================================================================================//
var lista = prompt("Qual exerícicio você vai fazer?");

if (lista == "ex1") {
    ex1();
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
else if (lista == "ex17") {
    ex17();
}
else if (lista == "ex18") {
    ex18();
}
else if (lista == "ex19") {
    ex19();
}
else if (lista == "ex20") {
    ex20();
}
else if (lista == "ex21") {
    ex21();
}
else if (lista == "ex22") {
    ex22();
}
else if (lista == "ex23") {
    ex23();
}
else if (lista == "ex24") {
    ex24();
}
else if (lista == "ex25") {
    ex25();
}
else if (lista == "ex26") {
    ex26();
}
else if (lista == "ex27") {
    ex27();
}
else if (lista == "ex28") {
    ex28();
}
else if (lista == "ex29") {
    ex29();
}
else if (lista == "ex30") {
    ex30();
}
else if (lista == "ex31") {
    ex31();
}
else if (lista == "ex32") {
    ex32();
}
else if (lista == "ex33") {
    ex33();
}
else if (lista == "ex34") {
    ex34();
}
else if (lista == "ex35") {
    ex35();
}
else if (lista == "ex36") {
    ex36();
}
else if (lista == "ex37") {
    ex37();
}
else if (lista == "ex375") {
    ex375();
}
else if (lista == "ex38") {
    ex38();
}
else if (lista == "ex39") {
    ex39();
}
else if (lista == "ex40") {
    ex40();
}
else if (lista == "ex41") {
    ex41();
}
else if (lista == "ex42") {
    ex42();
}
else if (lista == "ex43") {
    ex43();
}
else if (lista == "ex44") {
    ex44();
}