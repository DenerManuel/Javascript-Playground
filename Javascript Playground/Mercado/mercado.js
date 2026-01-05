let precoGlobal = []; // Vetor para receber os preços de cada produto.
let produtoGlobal = []; // Vetor para receber os nomes de cada produto.
let acumulador = 0; // Variável para acumular o resultados da soma de preço de cada produto.
//=====================//
function verificarProduto(valorSelecionado) { // Função que recebe um nome de produto e retorna o seu preço.
    let y = 0; // Variável para receber a posição que está o nome do produto.
    for (let x = 0 ; x < produtoGlobal.length ; x++) { // For que passará em todas as posições do vetor de nomes.
        if (valorSelecionado == produtoGlobal[x]) { // Se o nome do produto recebido for igual ao nome do produto na posição "x" do vetor de nomes.
            y = x; // Armazena a posição do produto na variável y.
            break; // Para o laço de repetição caso entrar no If.
        }
    }
    let valor = precoGlobal[y]; // Variável que recebe o preço do produto.

    return valor; // Retorna o preço do produto.
}
//===================================================//
function cadastrar() { // Função que é chamada ao clicar no botão "Cadastrar".
    let produtoSelect = document.getElementById("produto"); // Variável que recebe o elemento "seletc".
    let produto = document.getElementById("nomeProduto").value; // Variável que recebe o nome do produto.
    let preçoProduto = Number(document.getElementById("preçoProduto").value); // Variável que recebe o preço do produto.

    precoGlobal.push(preçoProduto); // Adiciona no vetor de preços, o preço do produto.
    produtoGlobal.push(produto); // Adiciona no vetor de nomes, o nome do produto.
    produtoSelect.innerHTML += (`<option value = '${produto}'>${produto}</option>`); // Cria um "option" no select com o nome do produto.
}

//=================================================================================//
function carrinho() { // Função que é chamada ao clicar no botão "Carrinho".
    let valorSelecionado = document.getElementById("produto").value; // Variável que recebe o nome do produto selecinado na caixa.
    let carrinho = document.getElementById("carrinho"); // Variável que recebe um parágrafo.
    let preco = verificarProduto(valorSelecionado); // Variável que chama a função que verifica o preço do produto, passando o nome do produto como parâmetro.
    acumulador += preco; // Adiciona o preço do produto na variável acumulador.

    carrinho.innerText += (`${valorSelecionado}\n`); // Coloca o nome do produto no parágrafo.
}

//==================================================================//
function preço() { // Função que é chamada ao clicar no botão "Ver o preço".
    let valorSelecionado = document.getElementById("produto").value; // Variável que recebe o nome do produto selecionado na caixa.
    let preco = verificarProduto(valorSelecionado); // Variável que chama a função que verifica o preço do produto, passando o nome do produto como parâmetro.
    let precoProduto = document.getElementById("preçoDoProduto"); // Variável que recebe o elemento "label".

    precoProduto.innerText = (`Preço: R$ ${preco} `); // Coloca o preço do produto no label.
}

//==================================================================//
function total() { // Função que é chamada ao clicar no botão "Total".
    let totalDoPreco = document.getElementById("total"); // Variável que recebe o elemento "label".
    totalDoPreco.innerText = (`R$ ${acumulador}`); // Coloca a soma dos preços de todos os produtos que estão no carrinho.
}

//======================================================//
function pagar() { // Função que é chamada ao clicar no botão "Pagar".
    let pagamento = document.getElementById("quantidadeDinheiro").value; // Variável que recebe o valor digitado no input.
    let mensagem = document.getElementById("mensagem"); // Variável que recebe um parágrafo.

    if (pagamento < acumulador) { // Se o valor digitado no input for menor que o total.
        mensagem.innerText = (`Falta R$ ${acumulador - pagamento}`); // Coloca no parágrafo a quantidade de dinheiro que falta para pagar.
        acumulador = (acumulador - pagamento); // Muda o valor do acumulador, para o valor que tinha nele - o valor digitado no input.
    }
    else if (pagamento == acumulador) { // Senão se o valor digitado no input for igual o total.
        mensagem.innerText = ("Certinho, muito obrigado e volte sempre :)"); // Coloca a mensagem no parágrafo.
    }
    else { // Senão
        mensagem.innerText = (`Seu troco é R$ ${pagamento - acumulador}`); // Coloca a mensagem no parágrafo.
    }
}

//==========================================================================//