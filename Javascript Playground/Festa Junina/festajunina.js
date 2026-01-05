function cadastrar() {
    var cadastrarProduto = document.getElementById("nomeProduto").value;
    var preçoProduto = document.getElementById("preçoProduto").value;

    var opção = document.getElementById("produto");
    opção.innerHTML += (`<option value = "valor1">cadastrarProduto</option>`);
}