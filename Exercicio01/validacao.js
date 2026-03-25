function validarDados(peso,altura){
    if(peso == '' || altura == '')
        return false
    else if(isNaN(peso) || isNaN(altura))
        return false
    else
        return true
}
module.exports = {
    validarDados
}