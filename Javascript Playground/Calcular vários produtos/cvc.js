var quantidade = Number(prompt("Quantos produtos você vai colocar?"));
var produto = 0;
var total = 0;

for (i = 1 ; i <= quantidade ; i++) {
    produto = Number(prompt(`Qual o valor do ${i}° produto?`));
    total += produto;
}
alert(`O total do valor é de ${total} reais.`);