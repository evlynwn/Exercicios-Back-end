const readline = require('readline')

const entradaDeDados =readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite o nome do aluno:', function(nome){
    let nomeAluno = nome

    entradaDeDados.question('Digite o nome do professor:', function(professor){
        let nomeProfessor = professor

        entradaDeDados.question('Digite o sexo do professor:', function(seProf){
            let sexProf = seProf

            entradaDeDados.question('Digite o sexo do aluno:', function(seAluno){
                let sexAluno = seAluno

                entradaDeDados.question("Digige o nome do curso:", function(curso){
                    let nomeCurso = curso

                    entradaDeDados.question("Digite o nome da disciplina:", function(disciplina){
                        let nomeDisciplina = disciplina

                        entradaDeDados.question("Digite a nota 1:", function(nota1){
                            let valor1 = Number (nota1)

                            entradaDeDados.question("Digite a nota 2:", function(nota2){
                                let valor2 = Number (nota2)

                                entradaDeDados.question("Digite a nota 3:", function(nota3){
                                    let valor3 = Number (nota3)

                                    entradaDeDados.question('Digite a nota 4:', function(nota4){
                                        let valor4 = Number (nota4)

                                        if(nota1 == '' || nota2 == '' || nota3 == '' || nota4 == ''){
                                            console.log('ERRO: Existem campos obrigatórios que não foram preenchidos')
                                        }else if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)){
                                            console.log('ERRO:Somente números são permitidos na entrada das notas')
                                        }
                                    })
                                 })
                            })
                        })
                    })
                })
            })

        })
    })
})