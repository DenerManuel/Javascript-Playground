function ex1() {
    var casa = {
        quartos: 2,
        tipo: "casa",
        endereço: "rua teste 123 - ZS",
    }
    alert(`${casa.tipo} com ${casa.quartos} quartos localizada na ${casa.endereço}`);
}

//===================================================================================//
function ex2() {
    var endereco = {
        rua: "Av do CPA",
        numero: 1293,
        bairro: "Jardim Cuiabá",
        cidade: "Cuiabá",
        uf: "MT"
    }
    alert(`O usuário mora em ${endereco.cidade} / ${endereco.uf}, no bairro ${endereco.bairro}, na ${endereco.rua}, n° ${endereco.numero}`)
}

//======================================================================//
var lista = prompt("Qual ex?");

if (lista == "ex1") {
    ex1();
}
else if (lista == "ex2") {
    ex2();
}