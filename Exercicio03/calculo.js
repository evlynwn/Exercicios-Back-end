function calculoTabuada(tInicial, tFinal, cInicial, cFinal) {

    for (let i = tInicial; i <= tFinal; i++) {
        console.log("\nTabuada do " + i);
        
        for (let j = cInicial; j <= cFinal; j++) {
            console.log(i + " x " + j + " = " + (i * j));
        }
    }
}

module.exports = {
    calculoTabuada
};