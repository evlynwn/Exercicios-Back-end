const readline = require('readline')
const calculo = require('./calculo')
const validacao = require('./validacao')

const gerenciarCalculos = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
console.log("****TABUADA****")

gerenciarCalculos.question('Digite a tabuada inicial:', function(tabInicial){
    let tInicial = tabInicial

    gerenciarCalculos.question('Digite a tabuada final:', function(tabFinal){
        let tFinal = tabFinal

        gerenciarCalculos.question('Digite o contador inicial', function(contInicial){
            let cInicial = contInicial

            gerenciarCalculos.question('Digite o contador final:', function(contFinal){
                let cFinal = contFinal
            })
        })
    })
})