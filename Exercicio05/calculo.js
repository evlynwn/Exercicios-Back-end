function separarNumeros(inicial, final) {

    let pares = [];
    let impares = [];

    for (let i = inicial; i <= final; i++) {

        if (i % 2 == 0) {
            pares.push(i);
        } else {
            impares.push(i);
        }
    }

    return {
        pares: pares,
        impares: impares
    };
}

module.exports = {
    separarNumeros
};