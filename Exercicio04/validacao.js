function validarNumero(valor) {
    if (valor === '' || isNaN(valor)) {
        return false;
    }
    return true;
}

module.exports = {
    validarNumero
};