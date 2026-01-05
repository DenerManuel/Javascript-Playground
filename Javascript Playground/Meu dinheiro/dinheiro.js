function dinheiro() {
    var qGanho = document.getElementById("qBolsa");
    var qMes = document.getElementById("qMeses");
    var qGasto = document.getElementById("qGasto");

    var ganho = Number(qGanho.value);
    var meses = Number(qMes.value);
    var gasto = Number(qGasto.value);

    var mensagem = ""
    var parágrafo = document.getElementById("dResultado");

    mensagem = `O total é de ${ganho * meses - gasto} reais`

    parágrafo.innerText = mensagem
}