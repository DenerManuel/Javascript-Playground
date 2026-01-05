function bhaskara() {
   const valorA = Number(document.getElementById("valorA").value);
   const valorB = Number(document.getElementById("valorB").value);
   const valorC = Number(document.getElementById("valorC").value);
   const delta = valorB ** 2 - 4 * valorA * valorC;

   let mensagem = "";
   let parágrafo = document.getElementById("resposta");

   mensagem = `O valor de x¹ é ${
      (-valorB + Math.sqrt(delta)) / (2 * valorA)
   } e o valor de x² é ${(-valorB - Math.sqrt(delta)) / (2 * valorA)}`;
   parágrafo.innerText = mensagem;
}
