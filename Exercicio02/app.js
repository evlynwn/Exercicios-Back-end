const readline = require('readline')
const calculo = require('./calculo')
const validacao = require('./validacao')

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite o nome do aluno: ', function(nome) {
    let nomeAluno = nome

    entradaDeDados.question('Digite o sexo do aluno: ', function(seAluno) {
        let sexoAluno = seAluno

        entradaDeDados.question('Digite o nome do professor: ', function(professor) {
            let nomeProfessor = professor

            entradaDeDados.question('Digite o sexo do professor: ', function(seProf) {
                let sexoProfessor = seProf

                entradaDeDados.question("Digite o nome do curso: ", function(curso) {
                    let nomeCurso = curso

                    entradaDeDados.question("Digite o nome da disciplina: ", function(disciplina) {
                        let nomeDisciplina = disciplina

                        entradaDeDados.question("Digite a nota 1: ", function(n1) {
entradaDeDados.question("Digite a nota 2: ", function(n2) {
entradaDeDados.question("Digite a nota 3: ", function(n3) {
entradaDeDados.question("Digite a nota 4: ", function(n4) {

    let valor1 = Number(n1)
    let valor2 = Number(n2)
    let valor3 = Number(n3)
    let valor4 = Number(n4)

    let notas = [valor1, valor2, valor3, valor4]

    let media = calculo.calcularMedia(notas)
    let resultado

    if (media >= 50 && media < 70) {

        entradaDeDados.question("Digite a nota do exame: ", function(exame) {

            let notaExame = Number(exame)

            notas.push(notaExame)

            resultado = calculo.verificarStatus(media, notaExame)

            exibirRelatorio()
        })

    } else {
        resultado = calculo.verificarStatus(media)
        exibirRelatorio()
    }

    function exibirRelatorio() {

        let alunoStr = sexoAluno.toUpperCase() === "F" ? "A aluna" : "O aluno"
        let professorStr = sexoProfessor.toUpperCase() === "F" ? "Professora" : "Professor"

        console.log("\n===== RELATÓRIO =====")
        console.log(`${alunoStr} ${nomeAluno} foi ${resultado.status} na disciplina ${nomeDisciplina}.`)
        console.log(`Curso: ${nomeCurso}`)
        console.log(`${professorStr}: ${nomeProfessor}`)
        console.log(`Notas: ${notas.join(", ")}`)
        console.log(`Média Final: ${resultado.mediaFinal.toFixed(2)}`)

        if (resultado.mediaExame !== undefined) {
            console.log(`Média Final do Exame: ${resultado.mediaExame.toFixed(2)}`)
        }

        entradaDeDados.close()
    }

            })})})})})})
        })
    })
    })
})
    