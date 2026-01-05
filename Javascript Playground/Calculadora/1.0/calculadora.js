function adição() {
    var elementInput = document.getElementById("num1")
    var elementInput2 = document.getElementById("num2")
    
    var valorInput = elementInput.value
    var valorInput2 = elementInput2.value
      valorInput = Number(valorInput)
      valorInput2 = Number(valorInput2)
    
    var resultado = (`${valorInput} mais ${valorInput2} é igual a ${valorInput + valorInput2}`);
    var parágrafo = document.getElementById("resultado");
    parágrafo.innerText = resultado
}

//-----------------------------------------------------------------------------------//
function subtração() {
    var elementInput = document.getElementById("num1")
    var elementInput2 = document.getElementById("num2")

    var valorInput = elementInput.value
    var valorInput2 = elementInput2.value
      valorInput = Number(valorInput)
      valorInput2 = Number(valorInput2)

    var resultado = (`${valorInput} menos ${valorInput2} é igual a ${valorInput - valorInput2}`);
    var parágrafo = document.getElementById("resultado");
    parágrafo.innerText = resultado
}

//-----------------------------------------------------------------------------------//
function multiplicação() {
    var elementInput = document.getElementById("num1")
    var elementInput2 = document.getElementById("num2")

    var valorInput = elementInput.value
    var valorInput2 = elementInput2.value
      valorInput = Number(valorInput)
      valorInput2 = Number(valorInput2)

    var resultado = (`${valorInput} vezes ${valorInput2} é igual a ${valorInput * valorInput2}`);
    var parágrafo = document.getElementById("resultado");
    parágrafo.innerText = resultado
}

//-----------------------------------------------------------------------------------//
function divisão() {
    var elementInput = document.getElementById("num1")
    var elementInput2 = document.getElementById("num2")

    var valorInput = elementInput.value
    var valorInput2 = elementInput2.value
      valorInput = Number(valorInput)
      valorInput2 = Number(valorInput2)

    var resultado = (`${valorInput} dividido ${valorInput2} é igual a ${valorInput / valorInput2}`);
    var parágrafo = document.getElementById("resultado");
    parágrafo.innerText = resultado
}

//-----------------------------------------------------------------------------------//
function porcentagem() {
    var elementInput = document.getElementById("num1")
    var elementInput2 = document.getElementById("num2")

    var valorInput = elementInput.value
    var valorInput2 = elementInput2.value
      valorInput = Number(valorInput)
      valorInput2 = Number(valorInput2)

    var resultado = (`${valorInput} por cento de ${valorInput2} é igual a ${valorInput * valorInput2 / 100}`);
    var parágrafo = document.getElementById("resultado");
    parágrafo.innerText = resultado
}

//-----------------------------------------------------------------------------------------//
function potência() {
    var elementInput = document.getElementById("num1")
    var elementInput2 = document.getElementById("num2")

    var valorInput = elementInput.value
    var valorInput2 = elementInput2.value
      valorInput = Number(valorInput)
      valorInput2 = Number(valorInput2)

    var resultado = (`${valorInput} elevado a ${valorInput2} é igual a ${valorInput ** valorInput2}`);
    var parágrafo = document.getElementById("resultado");
    parágrafo.innerText = resultado
}