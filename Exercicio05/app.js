const readline = require('readline')

const calculo = require('./calculo')
const validacao = require('./validacao')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Número inicial: ", function(n1) {

    rl.question("Número final: ", function(n2) {

        let inicial = Number(n1)
        let final = Number(n2)

        if (
            validacao.validarNumero(inicial) == false ||
            validacao.validarNumero(final) == false
        ) {
            console.log("Erro: digite apenas números!")
            rl.close()
            return
        }

        // valida intervalo
        if (!validacao.validarInicial(inicial)) {
            console.log("Erro: número inicial deve ser entre 0 e 500")
            rl.close()
            return
        }

        if (!validacao.validarFinal(final)) {
            console.log("Erro: número final deve ser entre 100 e 1000")
            rl.close()
            return
        }

        // valida regras
        if (inicial > final) {
            console.log("Erro: número inicial maior que o final")
            rl.close()
            return
        }

        if (inicial == final) {
            console.log("Erro: números não podem ser iguais")
            rl.close()
            return
        }

        // cálculo
        let resultado = calculo.separarNumeros(inicial, final)

        console.log("\nLista de números Pares")
        resultado.pares.forEach(n => console.log(n))
        console.log("Qtde de números encontrados:", resultado.pares.length)

        console.log("\nLista de números Ímpares")
        resultado.impares.forEach(n => console.log(n))
        console.log("Qtde de números encontrados:", resultado.impares.length)

        rl.close()
    })
})