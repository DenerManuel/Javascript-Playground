function lista1A() {
  var num1 = Number(prompt("Escolha um número"));
  var num2 = Number(prompt("Escolha outro número"));

  if (num1 > num2) {
    alert(`O ${num1} é maior que o ${num2}`);
  }
  else {
    alert(`O ${num2} é maior que o ${num1}`);
  }
}
//--------------------------------------------------//

function lista1B() {
  var num = Number(prompt("Escolha um número"));

  if (num % 2 == 0) {
    alert(`O ${num} é par`);
  }
  else {
    alert(`O ${num} é ímpar`);
  }
}
//----------------------------------------------//

function lista1C() {
  var num = Number(prompt("Escolha um número"));

  if (num % 2 == 1) {
    alert(`O ${num} é ímpar`);
  }
  else {
    alert(`O ${num} é par`);
  }
}
//----------------------------------------------//

function lista1D() {
  var num1 = Number(prompt("Escolha um número"));
  var num2 = Number(prompt("Escolha outro número"));

  if (num1 == num2) {
    alert(`${num1} e ${num2} são iguais`);
  }
  else {
    alert(`${num1} e ${num2} são diferentes`);
  }
}
//--------------------------------------------------//

function lista1E() {
  var num = Number(prompt("Escolha um número"));

  if (num % 2 && num % 10) {
    alert("É divisível");
  }
  else {
    alert("Não é divisível");
  }
}
//----------------------------------------------//

function lista1F() {
  var num1 = Number(prompt("Escolha um número"));

  if (num1 % 11 == 0 || num1 % 13 == 0) {
    alert("É divisível");
  }
  else {
    alert("Não é divisível");
  }
}
//-----------------------------------------------//

function lista2() {
  var turno = prompt("Em que turno você estuda?");

  if (turno == "M" || turno == "Matutino" || turno == "m" || turno == matutino) {
    alert("Bom dia!!");
  }
  else if (turno == "V" || turno == "Vespertino" || turno == "v" || turno == vespertino) {
    alert("Boa tarde!!");
  }
  else if (turno == "N" || turno == "Noturno" || turno == "n" || turno == noturno) {
    alert("Boa noite!!");
  }
  else{
    alert("Valor Inválido");
  }
}
//----------------------------------------------------------------------------------------//

function lista3() {
  var genero = prompt("Qual é o seu gênero?");

  if (genero == "F" || genero == "f") {
    alert("Feminino");
  } else if (genero == "M" || genero == "m") {
    alert("Masculino");
  } else {
    alert("Sexo Inválido");
  }
}
//--------------------------------------------//

function lista4() {
  var dividendo = Number(prompt("Escolha o dividendo"));
  var divisor = Number(prompt("Escolha o divisor"));

  if (divisor == 0) {
    alert("Divisão por 0");
  }
  else {
    alert(`${dividendo} dividido por ${divisor} é igual a ${dividendo / divisor}`);
  }
}
//--------------------------------------------------------------------------------//

function lista5() {
  var ano = Number(prompt("Escolha o ano"));
  var Bissexto = eBissexto(ano);

  if (Bissexto == true) {
    alert(`${ano} é um ano bissexto`);
  }
  else {
    alert(`${ano} não é um ano bissexto`);
  }
}
//-----------------------------------------//

function lista6() {
  var num1 = Number(prompt("Escolha um número"));
  var num2 = Number(prompt("Escolha outro número"));
  var símbolo = prompt("Escolha a operação");

  if (símbolo == "+") {
    alert(`${num1} + ${num2} = ${num1 + num2}`);
  }
  else if (símbolo == "-") {
    alert(`${num1} - ${num2} = ${num1 - num2}`);
  }
  else if (símbolo == "*") {
    alert(`${num1} * ${num2} = ${num1 * num2}`);
  }
  else if (símbolo == "/") {
    if (num2 == 0) {
      aler("Divisão por 0");
    }
    else {
    alert(`${num1} / ${num2} = ${num1 / num2}`);
    }
  }
  else {
    alert("Símbolo inválido")
  }
}
//-------------------------------------------------//

function lista7() {
  var num1 = Number(prompt("Escolha o primeiro número"));
  var num2 = Number(prompt("Escolha o seguno número"));
  var num3 = Number(prompt("Escolha o terceiro número"));

  let maior = [num1, num2, num3]
  var max = Math.max(...maior);
  alert(`O maior numero entre eles é o ${max}`)
}
//----------------------------------------------------------//

function lista8() {
  var produto1 = Number(prompt("Valor do primeiro produto"));
  var produto2 = Number(prompt("Valor do segundo produto"));
  var produto3 = Number(prompt("Valor do terceiro produto"));

  let menor = [produto1, produto2, produto3]
  var min = Math.min(...menor)

  if(min == 1) {
    alert(`O produto de ${min} real é mais barato`)
  }
  else {
    alert(`O produto de ${min} reais é mais barato`)
  }
}
//-----------------------------------------------------------//

function lista9() {
  var valor = Number(prompt("Escolha o valor do investimento"));

  if (valor <= 0) {
    alert("Valor inválido");
  }
  else if (valor <= 2000) {
    alert(`A taxa de correção é de R$${10 / 100 * valor} reais`);
  }
  else if (valor > 2000 && valor <= 5000) {
    alert(`A taxa de correção é de R$${12 / 100 * valor} reais`);
  }
  else {
    alert(`A taxa de correção é de ${13 / 100 * valor} reais`);
  }
}
//---------------------------------------------------------------//

function lista10() {
  var salario = Number(prompt("Digite o salário"));

  if (salario <= 0) {
    alert("Valor inválido");
  }
  else if (salario <= 1200) {
    alert(`O salário atual é ${salario + (10 / 100 * salario)} reais`);
  }
  else if (salario > 1200 && salario <= 3000) {
    alert(`O salário atual é ${salario + (7 / 100 * salario)} reais`);
  }
  else if (salario >= 3000 && salario <= 8000) {
    alert(`O salário atual é ${salario + (3 / 100 * salario)} reais`);
  }
  else {
    alert(`O salário atual é ${salario} reais`);
  }
}
//---------------------------------------------------------------------//

function lista11() {
  var velocidade = Number(prompt("Qual a velocidade"));

  if (velocidade > 60 && velocidade <= 70) {
    alert("Multa de 50 reais");
  }
  else if (velocidade > 70 && velocidade <= 90) {
    alert("Multa de 100 reais");
  }
  else if (velocidade > 90) {
    alert("Multa de 200 reais");
  }
  else {
    alert("Sem multa");
  }

}
//-----------------------------------------------------//

function lista12() {
  var vmaxima = Number(prompt("Qual a velocidade máxima permitida em uma avenida"));
  var velocidade = Number(prompt("Qual a velocidade do veículo"));

  if (velocidade > vmaxima && velocidade <= (vmaxima + 10)) {
    alert("Multa de 50 reais");
  }
  else if (velocidade > (vmaxima + 10) && velocidade <= (vmaxima + 30)) {
    alert("Multa de 100 reais");
  }
  else if (velociade > (vmaxima + 30)) {
    alert("Multa de 200 reais")
  }
  else {
    alert("sem multa");
  }
}
//----------------------------------------------------------------------------------//

function lista13() {
  var num1 = Number(prompt("Escolha o primeiro número"));
  var num2 = Number(prompt("Escolha o segundo numero"));
  var num3 = Number(prompt("Escolha o terceiro numero"));

  let maior = [num1, num2, num3]
  maior.reverse()
  alert(`A ordem decrescente é ${maior}`);
}
//-------------------------------------------------------//

function lista14() {
  var altura = Number(prompt("Qual a sua altura?"));
  var sexo = prompt("Qual o seu sexo?");

  if (sexo == "masculino" || sexo == "Masculino" || sexo == "m" || sexo == "M") {
    alert(72.2 * altura);
  }
  else if (sexo == "feminino" || sexo == "Feminino" || sexo == "f" || sexo == "F") {
    alert((62.1 * altura) - 44.7);
  }
  else {
    alert("Sexo inválido");
  }
}
//--------------------------------------------------------------------//

function lista15() {
  var lado1 = Number(prompt("Escolha o primeiro lado"));
  var lado2 = Number(prompt("Escolha o segundo lado"));
  var lado3 = Number(prompt("Escolha o terceiro lado"));

  if (lado1 == lado2 && lado1 == lado3 && lado2 == lado3) {
    alert("Triângulo Equilátero");
  }
  else if (lado1 == lado2 || lado1 == lado3 || lado2 == lado3) {
    alert("Triângulo Isósceles");
  }
  else {
    alert("Triângulo Escaleno");
  }
}
//--------------------------------------------------------------//
function eBissexto(ano) {
  var resultado = false
  
  if ((ano % 400 == 0) || (ano % 4 == 0 && ano % 100 != 0)) {
    resultado = true
  }
  else{
    resultado = false
  }
  return resultado
}
  
  
function Data(dia, mes, ano) {
  var resultado = false
  
  if (dia > 31 || dia <= 0 || mes > 12 || mes <= 0 || ano < 1) {
    resultado = false
  }
  else if ((mes == 1 || mes == 3 || mes == 5 || mes == 7 || mes == 8 || mes == 10 || mes == 12) && dia <= 31){
    resultado = true
  }
  else if ((mes == 4 || mes == 6 || mes == 9 || mes == 12) && dia <= 30){
    resultado = true
  }
  else if (mes == 2 && dia <= 28){
    resultado = true
  }
  else if (mes == 2 && dia <= 29){
    var eBi = eBissexto(ano);
  
    if (eBi == true){
      resultado = true
    }
    else{
      resultado = false
    }
  }
  else{
    resultado = false
  }
  return resultado
}

function lista16() {
  var dia = Number(prompt("Escolha o dia"));
  var mes = Number(prompt("Escolha o mes"));
  var ano = Number(prompt("Escolha o ano"));
  
  var data = Data(dia, mes, ano);

  if (data == true) {
    if (dia >= 18 && mes >= 6) {
      alert(2021 - ano)
    }
    else {
      alert(2022 - ano)
    }
  }
  else {
    alert("Data Inválida")
  }
}
//-----------------------------------------//

var lista = prompt("Qual o exercício que você quer ver? Exemplo, exercicio1a, exercicio1b, exercico2, etc")

if (lista == "exercicio1a") {
  lista1A();
}
else if (lista == "exercicio1b") {
  lista1B();
}
else if (lista == "exercicio1c") {
  lista1C();
}
else if (lista == "exercicio1d") {
  lista1D();
}
else if (lista == "exercicio1e") {
  lista1E();
}
else if (lista == "exercicio1f") {
  lista1F();
}
else if (lista == "exercicio2") {
  lista2();
}
else if (lista == "exercicio3") {
  lista3();
}
else if (lista == "exercicio4") {
  lista4();
}
else if (lista == "exercicio5") {
  lista5();
}
else if (lista == "exercicio6") {
  lista6();
}
else if (lista == "exercicio7") {
  lista7();
}
else if (lista == "exercicio8") {
  lista8();
}
else if (lista == "exercicio9") {
  lista9();
}
else if (lista == "exercicio10") {
  lista10();
}
else if (lista == "exercicio11") {
  lista11();
}
else if (lista == "exercicio12") {
  lista12();
}
else if (lista == "exercicio13") {
  lista13();
}
else if (lista == "exercicio14") {
  lista14();
}
else if (lista == "exercicio15") {
  lista15();
}
else if (lista == "exercicio16") {
  lista16();
}
//---------------------------------------------------------------------------------------------------------//