const readline = require('readline')
const calculo = require('./calculo')
const validacao = require('./validacao')

const calculandoIMC = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

console.log("***CALCULADORA DE IMC***")

calculandoIMC.question('Digite seu peso em kg:', function(peso){
    let pesoA = Number (peso)

    calculandoIMC.question('Digite sua altura:', function(altura){
        let alturaA = Number (altura)
        let imc = pesoA / (alturaA * alturaA);

        console.log(`Seu IMC é: ${imc.toFixed(2)}`);
        console.log(`Classificação: ${calculo.classificarIMC(imc)}`);

        calculandoIMC.close();
     })


     
})