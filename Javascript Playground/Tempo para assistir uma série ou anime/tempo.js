var nome = prompt("Qual o nome da série ou anime?");
var episódios = Number(prompt("Quantos episódios você vai assistir?"));
var tempo = Number(prompt("Quantos minutos tem mais ou menos cada episódio tirando a abertura e o encerramento?"));

alert(`Para assitir ${nome}, você demorará ${tempo * episódios} minutos ou ${tempo * episódios / 60} horas para assistir.`);