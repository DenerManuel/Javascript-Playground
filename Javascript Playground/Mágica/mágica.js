var nome = prompt("Olá, qual é o seu nome?");
var quer = prompt(`Olá ${nome}, você quer ver uma mágica? Sim ou Não`);

while (quer != "Sim" && quer != "sim" && quer != "Não" && quer != "não") {
    quer = prompt("Sim ou Não?");
}

if (quer == "Sim" || quer == "sim") {
    alert("Ok, então pense em um número de 0 a 100");
    alert("Agora faça ele vezes 2");
    alert("Agora adicione 20 à esse número");
    alert("Agora divide ele por 2");
    alert("Agora faça esse número menos o número que você pensou lá atrás");
    alert("O seu resultado é...");
    alert("10 :)");

    quer = prompt("Você quer fazer outra mágica parecida com essa? Sim ou Não");

    while (quer != "Sim" && quer != "sim" && quer != "Não" && quer != "não") {
        quer = prompt("Sim ou Não?");
    }

    if (quer == "Sim" || quer == "sim") {
        alert("Certo, então pense em outro número");
        alert("Agora adicione 10 à esse número");
        alert("Agora adicione 5 à esse número");
        alert("Agora diminua esse número pelo que você pensou");
        alert("E o resultado é...");
        alert("15 :)")
    
        quer = prompt("Quer mais uma vez uma mágica? essa é top");
    
        while (quer != "Sim" && quer != "sim" && quer != "Não" && quer != "não") {
            quer = prompt("Sim ou Não?");
        }
    
        if (quer == "Sim" || quer == "sim") {
            alert("Legal, então escolha um número de 1 à 9");
            alert("Agora, multiplique esse número por 2");
            alert("Agora adicione 5");
            alert("Agora multiplique por 5");
            alert("Agora, adicione um número de 1 à 9, você escolhe");
            alert("Agora, subtraia 25");
            alert("E o resultado final é...");
            alert("Você obteve um número de 2 digitos, o número dá esquerda é o 1° número que você pensou, e o número da direitaScoiso é o 2° número que você esolheu :)");
        }
    }
}

else {
    alert("Ok, então tchau")
}
