const readline = require('readline')
const calculo = require('./calculo')
const validacao = require('./validacao')


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

console.log("**** TABUADA ****")

// começa perguntas
rl.question("Tabuada inicial: ", function(tInicial) {

    rl.question("Tabuada final: ", function(tFinal) {

        rl.question("Contador inicial: ", function(cInicial) {

            rl.question("Contador final: ", function(cFinal) {

                // transforma em número
                tInicial = Number(tInicial)
                tFinal = Number(tFinal)
                cInicial = Number(cInicial)
                cFinal = Number(cFinal)

                console.log(validacao);

                if (
                isNaN(tInicial) ||
                isNaN(tFinal) ||
                isNaN(cInicial) ||
                isNaN(cFinal)
                ) {
                console.log("Erro: digite apenas números!");
                    } else {
                calculo.calculoTabuada(tInicial, tFinal, cInicial, cFinal);
                    }

                rl.close()
            })
        })
    })
})