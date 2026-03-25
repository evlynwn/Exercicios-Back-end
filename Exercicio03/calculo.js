/**
 *  tabuada inicial com 2 e tabuada final com 3
  *  contador inicial com 0 e contador final com 2
 */
function calculoTabuada(n1, n2, n3, n4) {
    let tabInicial = n1
    let tabFinal = n2
    let contInicial = n3
    let contFinal = n4
    let resposta
    let multiplicadorSecundario = contInicial

    //While = enquanto 2 for menor ou igual a 0 
    while (tabInicial <= tabFinal) {

        //Mostra no terminal a tabuada do 2
        console.log(`Tabuada do [${tabInicial}]`)

        //Enquanto o 0 for menor ou igual a 2
        while (multiplicadorSecundario <= contFinal) {
            //Atribui a resposta de 2 multiplicado por 2
            resposta = tabInicial * multiplicadorSecundario
            //Mostra no terminal 2 x 0 = 0
            console.log(`${tabInicial}x${multiplicadorSecundario}=${resposta}`)
            //Adiciona ao contador inicial +1
            multiplicadorSecundario++
        }
        //Adiciona +1 a tabela inicial
        tabInicial++
        //Atribui o multiplicador segundario a 1
        multiplicadorSecundario = contInicial
    }




}


calculoTabuada(2, 3, 0, 2)