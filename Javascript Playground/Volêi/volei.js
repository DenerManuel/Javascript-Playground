function girar2() {
    var AtacanteEsquerdo = document.getElementById("e2 ae");
    var Rede = document.getElementById("e2 r");
    var AtacanteDireito = document.getElementById("e2 ad");
    var DefesaEsquerda = document.getElementById("e2 de");
    var Meio = document.getElementById("e2 m");
    var DefesaDireita = document.getElementById("e2 dd");

    var Ae = AtacanteEsquerdo.value;
    var r = Rede.value;
    var Ad = AtacanteDireito.value;
    var De = DefesaEsquerda.value;
    var m = Meio.value;
    var Dd = DefesaDireita.value;

    AtacanteEsquerdo.value = De
    Rede.value = Ae
    AtacanteDireito.value = r
    DefesaDireita.value = Ad
    Meio.value = Dd
    DefesaEsquerda.value = m        
}
