function calcularFatorial(numero) {

    let resultado = 1;
    let conta = "";

    for (let i = numero; i >= 1; i--) {
        resultado = resultado * i;

        conta += i;

        if (i > 1) {
            conta += "x";
        }
    }

    return {
        conta: conta,
        resultado: resultado
    };
}

module.exports = {
    calcularFatorial
};