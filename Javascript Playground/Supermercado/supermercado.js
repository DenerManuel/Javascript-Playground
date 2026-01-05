let nomeGlobal = [];
let precoGlobal = [];
let estoqueGlobal = [];
let quantidadeGlobal = [];
let multiplicadorGlobal = 0;
let acumulador = 0;
let acumuladorTexto = "";
let acumuladorNum = 0;

//================================================//
function verificarQuantidade(nome) {
    let x = 0;

    for (let i = 0 ; i < nomeGlobal.length ; i++) {
        if (nome == nomeGlobal[i]) {
            x = i;
            break;
        }
    }
    
    let resultado = estoqueGlobal[x];

    return resultado;
}
//=================================================//
function verificarPreço(nome) {
    let x = 0;

    for (let i = 0 ; i < nomeGlobal.length ; i++) {
        if (nome == nomeGlobal[i]) {
            x = i;
            break;
        }
    }

    let resultado = precoGlobal[x];

    return resultado
} 

//================================================//
function acharPosicao(nome) {
    let x = 0;

    for (let i = 0 ; i < nomeGlobal.length ; i++) {
        if (nome == nomeGlobal[i]) {
            x = i;
            break;
        }
    }

    return x;
}

//=================================================//
function verificarNome(nome) {

    for (let i = 0 ; i < nomeGlobal.length ; i++) {
        if (nome == nomeGlobal[i]) {
            return true;
        }
    }
    
    return false;
}

//===================================================//
function cadastrar() {
    let nomeProduto = document.getElementById("nomeProduto").value;
    let precoProduto = document.getElementById("preçoProduto").value;
    let estoqueProduto = document.getElementById("estoqueProduto").value;
    let produtos = document.getElementById("produto");
    let quantidade = document.getElementById("quantidade");
    let mensagem = document.getElementById("nomeInválido");

    if (verificarNome(nomeProduto)) {
        mensagem.innerText = ("Nome já cadastrado, digite outro.");
    }
    else {        
        nomeGlobal.push(nomeProduto);
        precoGlobal.push(precoProduto);
        estoqueGlobal.push(estoqueProduto);
        quantidadeGlobal.push(Number(quantidade.innerText));

        produtos.innerHTML += (`<option value = '${nomeProduto}'>${nomeProduto}</option>`)
        mensagem.innerText = "";
    }
}

//====================================================================================//
function menos() {
    let quantidade = document.getElementById("quantidade");
    let limite = document.getElementById("limite")
    let valorSelecionado = document.getElementById("produto").value;
    let pegarPosicao = acharPosicao(valorSelecionado);

    if (limite.innerText == ("Máximo Atingido")) {
        limite.innerText = "";
    }
    
    if (quantidadeGlobal[pegarPosicao] == 0) {
        limite.innerText = ("Mínimo Atingido");
    }
    else {
        quantidadeGlobal[pegarPosicao] = (Number(quantidade.innerText)) - 1;
        quantidade.innerText = (quantidadeGlobal[pegarPosicao]);
    }
    multiplicadorGlobal = quantidadeGlobal[pegarPosicao];
}

//==========================================================//
function mais() {
    let quantidade = document.getElementById("quantidade");
    let valorSelecionado = document.getElementById("produto").value;
    let pegarQuantidade = verificarQuantidade(valorSelecionado);
    let limite = document.getElementById("limite");
    let pegarPosicao = acharPosicao(valorSelecionado);

    if ((limite.innerText == ("Mínimo Atingido")) || (limite.innerText == ("Máximo Atingido"))) {
        limite.innerText = "";
    }

    if (quantidade.innerText == pegarQuantidade) {
        limite.innerText = ("Máximo Atingido");
    }
    else {
        quantidadeGlobal[pegarPosicao] = (Number(quantidade.innerText)) + 1;
        quantidade.innerText = (quantidadeGlobal[pegarPosicao]);
    }
    multiplicadorGlobal = quantidadeGlobal[pegarPosicao];
}

//===============================================================================================//
function estoque() {
    let estoqueProduto = document.getElementById("estoque");
    let valorSelecionado = document.getElementById("produto").value;
    let pegarQuantidade = verificarQuantidade(valorSelecionado);

    estoqueProduto.innerText = (pegarQuantidade);
}

//==================================================================//
function preço() {
    let preçoProduto = document.getElementById("preço");
    let valorSelecionado = document.getElementById("produto").value;
    let pegarQuantidade = verificarPreço(valorSelecionado);

    preçoProduto.innerText = (pegarQuantidade);
}

//==================================================================//
function carrinho() {
    let valorSelecionado = document.getElementById("produto").value;
    let carrinhoTexto = document.getElementById("carrinho");
    let posicao = acharPosicao(valorSelecionado);
    let alerta = document.getElementById("alerta");

    if (quantidadeGlobal[posicao] == 0) {
        alerta.innerText = ("Defina uma quantidade.");
    }
    else if (estoqueGlobal[posicao] > 0 && quantidadeGlobal[posicao] > estoqueGlobal[posicao]) {
        alerta.innerText = ("Quantidade maior que o estoque.");
    }
    else if (estoqueGlobal[posicao] == 0) {
        alerta.innerText = ("Estoque esgotado.");
    }
    else {
        alerta.innerText = "";

        if (acumuladorTexto == nomeGlobal[posicao]) {
            carrinhoTexto.innerText = (`${quantidadeGlobal[posicao] + acumuladorNum} ${nomeGlobal[posicao]} \n`);
            acumuladorNum = quantidadeGlobal[posicao] + acumuladorNum;
            estoqueGlobal[posicao] = ((estoqueGlobal[posicao]) - (quantidadeGlobal[posicao]));
            acumulador += ((precoGlobal[posicao]) * (quantidadeGlobal[posicao]));
        }
        else {
            acumuladorTexto = nomeGlobal[posicao]
            carrinhoTexto.innerText += (`${quantidadeGlobal[posicao]} ${nomeGlobal[posicao]} \n`);
            acumuladorNum = quantidadeGlobal[posicao];    
            acumulador += ((precoGlobal[posicao]) * (quantidadeGlobal[posicao]));
            estoqueGlobal[posicao] = ((estoqueGlobal[posicao]) - (quantidadeGlobal[posicao]));
        }    
    }  
}

//========================================================================================//
function total() {
    let totalPreco = document.getElementById("total");

    totalPreco.innerText = (`R$ ${acumulador}`);
}

//====================================================//
function pagar() {
    let pagamento = document.getElementById("quantidadeDinheiro").value;
    let mensagem = document.getElementById("mensagem");
    let carrinhoTexto = document.getElementById("carrinho");
    let totalPreco = document.getElementById("total"); 

    if (pagamento < acumulador) {
        mensagem.innerText = (`Falta R$ ${acumulador - pagamento}`); 
        acumulador = (acumulador - pagamento); 
    }
    else if (pagamento == acumulador) { 
        mensagem.innerText = ("Certinho, muito obrigado e volte sempre :)"); 
    }
    else { 
        mensagem.innerText = (`Seu troco é R$ ${pagamento - acumulador}`); 
    }

    acumulador = 0;
    carrinhoTexto.innerText = "";
    totalPreco.innerText = "";
}