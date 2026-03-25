function calcularMedia(nota1, nota2,nota3,nota4){
    let resultado = (nota1 + nota2 + nota3 + nota4) / 4
    return resultado
}

function classificarStatus(){

    if( resultado >= 70){
        return("APROVADO");
    }else if(resultado < 50){
        return("Reprovado");
    }else if(resultado = 50 && 69){
        return("")
    }

}