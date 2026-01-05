let estudantes = []
let num = 1
let disciplinas = []

function cadastrarNome() {
  let nomeAluno = document.getElementById("nome").value

  let estudante = {
    nome: nomeAluno,
    disciplina: [],
  }

  estudantes.push(estudante)

  let selectCadastro = document.getElementById("alunosCadastrados")
  selectCadastro.innerHTML += `<option value = "${nomeAluno}">${nomeAluno}</option>\n`

  limparNome()
}

//====================================================//
function limparDisciplinas() {
  const limparMatéria = (document.getElementById("disciplina").value = "")
  const limparConceito = (document.getElementById("conceito").value = "")
  const limparFaltas = (document.getElementById("faltas").value = "")
}
//=========================================================================//
function limparNome() {
  const limparNome = (document.getElementById("nome").value = "")
}

//============================================================//
function cadastrarDisciplina() {
  const matéria = document.getElementById("disciplina").value
  const conceito = document.getElementById("conceito").value
  const faltas = Number(document.getElementById("faltas").value)
  let nomeSelecionado = document.getElementById("alunosCadastrados")
  let situação = ""

  if (matéria == "" || conceito == "") {
    if (matéria == "" && conceito != "") {
      let parágrafo = document.getElementById("cadastrarErro")
      parágrafo.innerText = "Selecione a matéria."
    } else if (matéria != "" && conceito == "") {
      let parágrafo = document.getElementById("cadastrarErro")
      parágrafo.innerText = "Selecione o conceito."
    } else if (matéria == "" && conceito == "") {
      let parágrafo = document.getElementById("cadastrarErro")
      parágrafo.innerText = "Selecione a matéria e o conceito."
    }
  } else {
    let p = document.getElementById("cadastrarErro")
    p.innerText = ""

    if (conceito != "D" && faltas <= 25) {
      situação = "Aprovado"
    } else {
      situação = "Reprovado"
    }

    let disciplina = {
      nome: matéria,
      conceito: conceito,
      faltas: faltas,
      situação: situação,
    }

    estudantes[nomeSelecionado.selectedIndex].disciplina.push(disciplina)

    limparDisciplinas()
  }
}

//=========================================================================//
function cadastrar() {
  let alunoSelecionado = document.getElementById("alunosCadastrados")

  let aluno = document.getElementById("estudante")
  aluno.innerHTML += `<option value = "${alunoSelecionado.selectedIndex}">${
    estudantes[alunoSelecionado.selectedIndex].nome
  }</option>`
}

//=======================================================================//
function mostrar() {
  let estudanteSelecionado = document.getElementById("estudante")
  let texto = `<p></p>`
  let div = document.getElementById("tabela")

  for (
    i = 0;
    i < estudantes[estudanteSelecionado.selectedIndex].disciplina.length;
    i++
  ) {
    texto += `<label>Matéria: ${
      estudantes[estudanteSelecionado.selectedIndex].disciplina[i].nome
    } 
        | Conceito: ${
          estudantes[estudanteSelecionado.selectedIndex].disciplina[i].conceito
        } | 
        Porcentagem de Faltas: ${
          estudantes[estudanteSelecionado.selectedIndex].disciplina[i].faltas
        }% 
        | Situação: ${
          estudantes[estudanteSelecionado.selectedIndex].disciplina[i].situação
        }\n
        <p></p>\n</label>`
  }

  div.innerHTML = texto
}
