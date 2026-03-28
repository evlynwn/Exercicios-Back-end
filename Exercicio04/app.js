const readline = require('readline')

const calculo = require('./calculo')
const validacao = require('./validacao')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite um número: ", function(num) {

    let numero = Number(num)

    if (validacao.validarNumero(numero) == false) {
        console.log("Erro: digite um número válido!")
        rl.close()
        return
    }

    if (numero == 0) {
        console.log("Erro: não existe fatorial de 0")
    } else if (numero == 1) {
        console.log("Erro: precisa ser maior que 1")
    } else {

        let resultado = calculo.calcularFatorial(numero)

        console.log(`Fatorial de ${numero} é ${resultado.conta} = ${resultado.resultado}`)
    }

    rl.close()
})