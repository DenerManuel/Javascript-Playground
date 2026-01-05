function bhaskara() {
   const valueA = document.getElementById("valueA");
   const valueB = document.getElementById("valueB");
   const valueC = document.getElementById("valueC");
   const valueDelta = valueB ** 2 - 4 * valueA * valueC;

   let message = "";
   let paragraph = document.getElementById("resposta");

   message = `O valor de x¹ é ${
     (-valueB + Math.sqrt(valueDelta)) / (2 * valueA)
   } e o valor de x² é ${(-valueB - Math.sqrt(valueDelta)) / (2 * valueA)}`;
   paragraph.innerText = message;
}
