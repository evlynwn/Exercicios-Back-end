function validarNumero(valor) {
    if (valor === '' || isNaN(valor)) {
        return false;
    }
    return true;
}

function validarInicial(valor) {
    return valor >= 0 && valor <= 500;
}

function validarFinal(valor) {
    return valor >= 100 && valor <= 1000;
}

module.exports = {
    validarNumero,
    validarInicial,
    validarFinal
};