function calculo(altura,peso){
    let imc = peso /  (altura * altura)
    return imc 
}

function classificarIMC(imc){
        
    if (imc < 18.5){
        return("Abaixo do peso");    
    }else if (imc < 25){
        return("Peso normal");
    }else if (imc < 30){
        return("Acima do peso");
    }else if (imc < 35){
        return("Obesidade grau 1");
    }else if (imc < 39){
        return("Obesidade grau 2");
    }else if (imc >= 40){
        return("Obesidade grau 3");
    }

}
module.exports = {
    calculo,
    classificarIMC
}