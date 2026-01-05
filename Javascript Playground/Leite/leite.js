function leite() {
    var qLeite = document.getElementById("num leite");
    var num = Number(qLeite.value);

    var mensagem = ""
    var parágrafo = document.getElementById("resultado leite")

    mensagem = `${num * 8} reais`
    parágrafo.innerText = mensagem    
}