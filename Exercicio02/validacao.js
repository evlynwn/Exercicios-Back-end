function validarNumero(valor) {
    if (isNaN(valor) || valor === '') {
        return false;
    }
    return true;
}

module.exports = {
    validarNumero
};