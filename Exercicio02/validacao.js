function validarDados(nota1,nota2,nota3,nota4){
    if( nota1 == '' ||nota2  == ''||nota3 == ''||nota4 == '')
        return false
    else if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4))
        return false
    else if (
        nota1 > 100 || nota1 < 0 ||
        nota2 > 100 || nota2 < 0 ||
        nota3 > 100 || nota3 < 0 ||
        nota4 > 100 || nota4 < 0

    ) {
       
    }
}
function validarDados(nota1,nota2,nota3,nota4){
}
module.exports = {
    validarDados
}