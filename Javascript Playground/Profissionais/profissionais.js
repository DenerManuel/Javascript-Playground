let profissionais = [];
let quantidade = 0;
function calcularImposto(salario) {
    let i = 0;

    if (salario < 1903.99) {
        return i;
    }
    else {
        if (salario >= 1903.99 && salario > 2826.65) {
            i += 69.19
        }
        else {
            i += (salario - 1903.99) * 0.075
        }
        if (salario >= 2826.66 && salario > 3751.05) {
            i += 138.65
        }
        else {
            i += (salario - 2826.66) * 0.15
        }
        if (salario >= 3751.06 && salario > 4664.68) {
            i += 205.56
        }
        else {
            i += (salario - 3751.06) * 0.225
        }
        if (salario >= 4664.69) {
            i += (salario - 4664.69) * 0.275
        }
        return i
    }
}


function cadastrar() {
    const nome = document.getElementById("nome").value;
    const data = {
        "dia": Number(document.getElementById("dia").value),
        "mês": Number(document.getElementById("mes").value)
    }
    const salário = Number(document.getElementById("salário").value);
    const imposto = calcularImposto(salário);

    const pessoas = {
        "nome": nome,
        "data": data,
        "salário": salário,
        "imposto": imposto
    }
    
    profissionais.push(pessoas);

    let select = document.getElementById("profissionais");
    select.innerHTML += (`<option>${nome}</option>`)

    quantidade++;
}

//====================================================================//
function mostrar() {
    let div = document.getElementById("tabela");
    let posicao = document.getElementById("profissionais");
    div.innerHTML = (`<p></p>\n
    <label>Nome: ${profissionais[posicao.selectedIndex].nome}</label>\n
    <p></p>\n
    <label>Data de Admissão: Dia: ${profissionais[posicao.selectedIndex].data.dia} | 
    Mês: ${profissionais[posicao.selectedIndex].data.mês}</label>\n
    <p></p>\n
    <label>Salário: R$ ${profissionais[posicao.selectedIndex].salário}</label>\n
    <p></p>\n
    <label>Imposto: R$ ${(profissionais[posicao.selectedIndex].imposto).toFixed(2)}</label>`)
}

//===========================================================================================//
function média() {
    let media = 0;
    let div = document.getElementById("tabela");

    for (let i = 0 ; i < profissionais.length ; i++) {
        media += (profissionais[i].salário)
    }

    div.innerHTML = (`<p></p>\n
    <label>A média dos salários dos profissionais é R$ ${media / quantidade}.</label>`)
}

//=====================================================================================//
function maior() {
    let maior = (profissionais[0]);
    let div = document.getElementById("tabela");

    for (i = 1 ; i < profissionais.length ; i++) {
        if ((profissionais[i].salário) > (maior.salário)) {
            maior = (profissionais[i]); 
        }
    }

    div.innerHTML = (`<p></p>\n
    <labe>Nome: ${maior.nome}</labe>\n
    <p></p>\n
    <label>Data de Admissão: Dia: ${maior.data.dia} | Mês: ${maior.data.mês}</label>\n
    <p></p>\n
    <label>Salário: ${maior.salário}</label>\n
    <p></p>\n
    <label>Imposto: ${(maior.imposto).toFixed(2)}</label>`)
} 