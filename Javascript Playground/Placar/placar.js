function tabela() {
    var time1 = document.getElementById("t1").value;
    var time2 = document.getElementById("t2").value;
    var pontoSet = document.getElementById("ponto set").value;
    var time1Tabela = document.getElementById("t1t");
    var time2Tabela = document.getElementById("t2t");
    var pontoT1 = document.getElementById("t1p");
    var pontoT2 = document.getElementById("t2p");
    var setT1 = document.getElementById("t1s");
    var setT2 = document.getElementById("t2s");
    
    time1Tabela.value = time1;
    time2Tabela.value = time2;
    pontoT1.value = 0;
    pontoT2.value = 0;
    setT1.value = 0;
    setT2.value = 0;
}

//============================================================//
function t1ponto() {
    var pontoT1 = document.getElementById("t1p");
    var pontoT2 = document.getElementById("t2p");
    var setT1 = document.getElementById("t1s");
    var setT2 = document.getElementById("t2s");
    var pontoSet = document.getElementById("ponto set")
    var time1 = document.getElementById("t1").value;
    var vencedor = document.getElementById("v");


    pontoT1.value++;


    if ((pontoT1.value == (pontoSet.value - 1)) && (pontoT2.value == (pontoSet.value - 1))) {
        pontoSet.value++;
    } 

    if (pontoT1.value == pontoSet.value) {
        setT1.value++;
        pontoT1.value = 0;
        pontoT2.value = 0;  
    }
    if (setT1.value == 2) {
        vencedor.value = time1;
    }
    
}

//==================================================================//
function t2ponto() {
    var pontoT1 = document.getElementById("t1p");
    var pontoT2 = document.getElementById("t2p");
    var setT1 = document.getElementById("t1s");
    var setT2 = document.getElementById("t2s");
    var pontoSet = document.getElementById("ponto set");
    var vencedor = document.getElementById("v");
    var time2 = document.getElementById("t2").value;
    
    pontoT2.value++;

    if ((pontoT2.value == (pontoSet.value - 1)) && (pontoT1.value == (pontoSet.value - 1))) {
        pontoSet.value++;
    }
    if (pontoT2.value == pontoSet.value) {
        setT2.value++;
        pontoT2.value = 0;
        pontoT1.value = 0;    
    }
    if (setT2.value == 2) {
        vencedor.value = time2;
    }
}

//===========================================================================================//
