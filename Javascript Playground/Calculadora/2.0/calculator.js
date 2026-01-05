const calculatorObj = {
   addition: (number1, number2) => {
      return mathOperation(number1, number2, "addition");
   },

   subtraction: (number1, number2) => {
      return mathOperation(number1, number2, "subtraction");
   },

   multiplication: (number1, number2) => {
      return mathOperation(number1, number2, "multiplication");
   },

   division: (number1, number2) => {
      return mathOperation(number1, number2, "division");
   },

   percentage: (number1, number2) => {
      return mathOperation(number1, number2, "percentage");
   },

   potency: (number1, number2) => {
      return mathOperation(number1, number2, "potency");
   },
};

function calculator(operation) {
   const number1 = Number(document.getElementById("number1").value);
   const number2 = Number(document.getElementById("number2").value);

   document.getElementById("response").innerHTML = calculatorObj[operation](
      number1,
      number2
   );
}

function mathOperation(number1, number2, operation) {
   if (operation === "addition") {
      return `${number1} <strong>+</strong> ${number2} = <strong>${
         number1 + number2
      }</strong>`;
   } else if (operation === "subtraction") {
      return `${number1} <strong>-</strong> ${number2} = <strong>${
         number1 - number2
      }</strong>`;
   } else if (operation === "multiplication") {
      return `${number1} <strong>x</strong> ${number2} = <strong>${
         number1 * number2
      }</strong>`;
   } else if (operation === "division") {
      if (number2 === 0) {
         return "Não é possível dividir um número por 0.";
      }
      return `${number1} <strong>/</strong> ${number2} = <strong>${
         number1 / number2
      }</strong>`;
   } else if (operation === "percentage") {
      return `${number1} <strong>%</strong> ${number2} = <strong>${
         (number1 * number2) / 100
      }</strong>`;
   } else if (operation === "potency") {
      return `${number1} <strong>^</strong> ${number2} = <strong>${
         number1 ** number2
      }</strong>`;
   }
}
