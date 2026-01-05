let cont = ("");
let calculatorValues = {
    zero: () => {
        if ((cont != ("")) && (cont != ("0"))) {
            cont += ("0")
        }
    },
    um: () => { cont += ("1") },
    dois: () => { cont += ("2") },
    tres: () => { cont += ("3") },
    quatro: () => { cont += ("4") },
    cinco: () => { cont += ("5") },
    seis: () => { cont += ("6") },
    sete: () => { cont += ("7") },
    oito: () => { cont += ("8") },
    nove: () => { cont += ("9") },
    dez: () => { cont += ("10") },
    divisao: () => { cont += ("/") },
    multiplicacao: () => { cont += ("*") },
    mais: () => { cont += ("+") },
    menos: () => { cont += ("-") },
    igual: () => {
        let total = eval(cont);
        cont = String(total)
    }
}

function calculator(valor) {
    calculatorValues[valor]()

    let resultado = document.getElementById("resultado")
    resultado.innerText = (cont)
}