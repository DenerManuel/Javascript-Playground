function imposto() {
    var impostoRenda = document.getElementById("salário");
    var salário = Number(impostoRenda.value);

    var mensagem = ""
    var parágrafo = document.getElementById("resultado");

   if (salário <= 1903.98) {
    mensagem = `Você não pagará imposto, então seu salário é de R$${salário}`
   }
   else if (salário > 1903.98 && salário <= 2826.65) {
    mensagem = `Você pagará imposto de 7,5%, seu salário é de R$${salário - (salário * 7.5 / 100)}`
   }
   else if (salário > 2826.65 && salário <= 3751.05) {
    mensagem = `Você pagará imposto de 15%, seu salário é de R$${salário - (salário * 15 / 100)}`
   }
   else if (salário > 3751.05 && salário <= 4664.68) {
    mensagem = `Você pagará imposto de 22,5%, seu salário é de R$${salário - (salário * 22.5 / 100)}`
   }
   else {
    mensagem = `Você pagará imposto de 27,5%, seu salário é de R$${salário - (salário * 27.5 / 100)}`
   }
   parágrafo.innerText = mensagem
}
