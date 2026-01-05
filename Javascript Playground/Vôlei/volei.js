function volei() {
    var atacanteE = document.getElementById("ae v");
    var rede = document.getElementById("r v");
    var atacanteD = document.getElementById("ad v");
    var defensorE = document.getElementById("de v");
    var meio = document.getElementById("m v");
    var defensorD = document.getElementById("dd v");

    var aE = atacanteE.value;
    var r = rede.value;
    var aD = atacanteD.value;
    var dE = defensorE.value;
    var m = meio.value;
    var dD = defensorD.value;

    var mensagem = "";
    var paragrafo = document.getElementById("resultado v");

    mensagem = (`${aE} / ${r} / ${aD} \n ${dE} / ${m} / ${dD}`)
    paragrafo.innerText = mensagem;
}

//=============================================================//
function girar() {
    var atacanteE = document.getElementById("ae v");
    var rede = document.getElementById("r v");
    var atacanteD = document.getElementById("ad v");
    var defensorE = document.getElementById("de v");
    var meio = document.getElementById("m v");
    var defensorD = document.getElementById("dd v");

    var aE = defensorE.value;
    var r = rede.value;
    var aD = atacanteD.value;
    var dE = defensorE.value;
    var m = meio.value;
    var dD = defensorD.value;
}
