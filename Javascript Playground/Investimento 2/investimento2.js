function investimento() {
    var investimento = Number(document.getElementById("i").value);
    var jurosAnuais = Number(document.getElementById("j").value);
    var saldo = investimento;
    var valorJuros = 0;
    var ano = Number(document.getElementById("a").value);

    var mensagem = "";
    var parágrafo = document.getElementById("r");

    for (a = 1 ; a <= ano ; a++) {
        for (i = 2 ; i <= 12 ; i++) {
            saldo += investimento
        }
        valorJuros += (saldo * (jurosAnuais / 100));
    }
    mensagem = (`O lucro obtido pelos juros é de R$ ${valorJuros}.`);
    parágrafo.innerText = mensagem
}