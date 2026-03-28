function calcularMedia(notas) {
    
    let soma = notas.reduce((a, b) => a + b, 0);


    return soma / notas.length;
}

function classificarStatus(media) {

    if (media >= 70) {
        return "APROVADO";

    
    } else if (media < 50) {
        return "REPROVADO";

    
    } else {
        return "DE EXAME";
    }
}


function verificarStatus(media, notaExame = null) {
    let statusInicial = classificarStatus(media);

    if (statusInicial === "APROVADO" || statusInicial === "REPROVADO") {
        return {
            status: statusInicial,  
            mediaFinal: media      
        };
    }

    if (notaExame === null) {
        throw new Error("Nota de exame não informada.");
    }

    let mediaExame = (media + notaExame) / 2;

    if (mediaExame >= 60) {
        return {
            status: "APROVADO NO EXAME",
            mediaFinal: media,
            mediaExame
        };
    } else {
        return {
            status: "REPROVADO NO EXAME",
            mediaFinal: media,
            mediaExame
        };
    }
}

module.exports = {
    calcularMedia,
    classificarStatus,
    verificarStatus
};