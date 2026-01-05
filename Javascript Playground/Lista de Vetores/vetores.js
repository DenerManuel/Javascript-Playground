function criarVetor() {
    let vetor = [];
    let tamanho = Number(prompt("Qual o tamanho do vetor?"));
    let num = 0;

    for (i = 1 ; i <= tamanho ; i++) {
        num = Number(prompt("Digite um número"));
        vetor.push(num);
    }
    return vetor
}

//===========================================================//
function intersecao(vetor, num) {
    for (let i = 0 ; i < vetor.length ; i++) {
        if (num == vetor[i]) {
            return true
        }
    }
    return false
}

//======================== =================//
function ex1() {
    let vetor = [];
    let num = 0;

    for (let i = 1 ; i <= 10 ; i++) {
        num = Number(prompt("Digite um número"));
        vetor.push(num ** 2);
    }
    alert(vetor);
}

//===============================================//
function ex2() {
    let vetor = [];
    let num = 0;

    for (let i = 1 ; i <= 5 ; i++) {
        num = Number(prompt("Digite um número"));
        
        while (num <= 0) {
            num = Number(prompt("Digite um número maior que 0"));
        }
        vetor.push(num);
    }
    alert(vetor);
}

//===============================================================//
function ex3() {
    let vetor = criarVetor();

    ex3a(vetor);
    ex3b(vetor);
    ex3c(vetor);
    ex3d(vetor);
    ex3e(vetor);
    ex3f(vetor);
    ex3g(vetor);
    ex3h(vetor);
    ex3i(vetor);
}

//===========================================================//
function ex3a(vetor) {
    let vetor2 = [];

    for (let i = (vetor.length - 1) ; i >= 0 ; i--) {
        vetor2.push(vetor[i]);
    }
    alert(vetor2);
}

//===============================================//
function ex3b(vetor) {
    let vetor2 = [];
    let acumulador = false;
    
    for (let i = 0 ; i < vetor.length ; i++) {
        if (vetor[i] % 2 == 0) {
            acumulador = intersecao(vetor2, vetor[i]);

            if (acumulador == false) {
                vetor2.push(vetor[i]);
            }
            
        }
    }
    alert(vetor2);
}

//===============================================//
function ex3c(vetor) {
    let resultado = 0;
    let impar = 0;

    for (let i = 0 ; i < vetor.length ; i++) {
        if (vetor[i] % 2 == 1) {
            impar += vetor[i];
        }
    }
    alert(impar)    
}

//================================================//
function ex3d(vetor) {
    let media = 0;

    for (let i = 0 ; i < vetor.length ; i++) {
        media += vetor[i];
    }
    alert(media / vetor.length);
}

//===============================================//
function ex3e(vetor) {
    let maior = vetor[0];
    let posicao = 0;

    for (let i = 1 ; i < vetor.length ; i++) {
        if (vetor[i] > maior) {
            maior = vetor[i];
            posicao = i;
        }
    }
    alert(`O maior valor é o ${maior} e a posição é ${posicao}`);
}

//===============================================================//
function ex3f(vetor) {
    let menor = vetor[0];
    let posicao = 0;

    for (let i = 1 ; i < vetor.length ; i++) {
        if (vetor[i] < menor) {
            menor = vetor[i];
            posicao = i;
        }
    }
    alert(`O maior valor é o ${menor} e a posição é ${posicao}`);
}

//===============================================================//
function ex3g(vetor) {
    let vetor2 = [];
    let vetor3 = [];
    let acumulador = false;

    for (let i = 0 ; i < vetor.length ; i++) {
        acumulador = intersecao(vetor2, vetor[i]);

        if (acumulador == false) {
            vetor2.push(vetor[i]);
        }
        else {
            vetor3.push(vetor[i]);
        }
    }
    alert(vetor3);
}

//==============================================================//
function ex3h(vetor) {
    let vetor2 = [];
    let acumulador = 0;

    for (let i = 0 ; i < vetor.length ; i++) {
        acumulador = 0;

        for (let x = 0 ; x < vetor.length ; x++) {
            if (vetor[i] == vetor[x]) {
                acumulador++
            }
        }
        
        if (acumulador == 1) {
            vetor2.push(vetor[i]);
        }
    }
    alert(vetor2)
}

//=========================//
function ex3i(vetor) {
    let vetor2 = [];
    let acumulador = 0;

    for (let i = 0 ; i < vetor.length ; i++) {
        acumulador = 0;

        for (let x = 0 ; x < vetor.length ; x++) {
            if (vetor[i] == vetor[x]) {
                acumulador++
            }
        }
        vetor2.push(acumulador);
    }
    alert(vetor2)
}

//=========================//
function ex4() {
    let vetor = [];
    let num = 0;
    let qDivisores = 0;

    for (let a = 1 ; a <= 7 ; a++) {
        num = Number(prompt("Digite um número"));
        
        for (let i = num ; i >= 1 ; i--) {
            if (num % i == 0) {
                qDivisores++;
            }
        }
        
        if (qDivisores == 2) {
            vetor.push(num);
        }
        qDivisores = 0;
    }
    alert(vetor);
}

//===============================================//
function ex5() {
    let vetor = criarVetor();
    let vetor2 = criarVetor();
    let vetor3 = [];
    let acumulador = true;

    for (let a = 0 ; a < vetor.length ; a++) {
        for (let i = 0 ; i < vetor2.length ; i++) {
            if (vetor[a] == vetor2[i]) {
                acumulador = intersecao(vetor3, vetor[a]);

                if (acumulador == false) {
                    vetor3.push(vetor[a]);
                    break
                }
            }
        }
    }
    alert(vetor3);

}

//========================================================//
function ex6() {
    let vetor = criarVetor();
    let vetor2 = criarVetor();
    let vetor3 = [];
    let acumulador = false;

    for (let a = 0 ; a < vetor.length ; a++) {
        acumulador = intersecao(vetor3, vetor[a]);

        if (acumulador == false) {
            vetor3.push(vetor[a]);
        }

        for (let i = 0 ; i < vetor2.length ; i++) {
            acumulador = intersecao(vetor3, vetor2[i]);

            if (acumulador == false) {
                vetor3.push(vetor2[i]);
            }
        }
    }
    alert(vetor3);
}

//=====================================================//
function ex7() {
    let vetor = criarVetor();
    let vetor2 = [];
    let acumulador = 0;

    for (let x = (vetor.length - 1) ; x >= 0 ; x--) {
        vetor2.push(vetor[x]);
    }

    for (let a = 0 ; a < vetor.length ; a++) {
        if (acumulador == 0) {
            for (i = a ; i < vetor2.length ; i++) {
                if (vetor[a] != vetor2[i]) {
                    acumulador++;
                    break
                }
                break
            }
        }
        else {
            break
        }        
    }

    if (acumulador == 0) {
        alert("Esse vetor é um palíndromo");
    }
    else {
        alert("Esse vetor não é um palíndromo");
    }
}

//==================================================//
function ex8() {
    let vetor = criarVetor();
    let decrescente = vetor[0];
    let acumulador = 0;

    for (i = 0 ; i < vetor.length ; i++) {
        if (vetor[i] > decrescente) {
            acumulador++
            break
        }
        else {
            decrescente = vetor[i];
        }
    }
    
    if (acumulador == 0) {
        alert("True");
    }
    else {
        alert("False");
    }
}
//======================================//
let lista = prompt("Qual o exercício?");

if (lista == "ex1") {
    ex1();
}
else if (lista == "ex2") {
    ex2();
}
else if (lista == "ex3") {
    ex3();
}
else if (lista == "ex4") {
    ex4();
}
else if (lista == "ex5") {
    ex5();
}
else if (lista == "ex6") {
    ex6();
}
else if (lista == "ex7") {
    ex7();
}
else if (lista == "ex8") {
    ex8();
}