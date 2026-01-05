function girar() {
    var nome1 = document.getElementById("e1");
    var nome2 = document.getElementById("e2");


    var parágrafo = document.getElementById("r");

    var acumulador = nome1.value
    nome1.value = nome2.value
    nome2.value = acumulador
}