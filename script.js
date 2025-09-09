function receba10() {

    let numeros = [];

    for ( i = 0; i < 10; i++) {
         num = parseInt(prompt(`Digite o ${i + 1}º número:`));
        numeros.push(num);
    }

    let resultado = "Números digitados:\n";
    for ( i = 0; i < numeros.length; i++) {
        resultado += numeros[i] + "\n";
    }

    alert(resultado);
}

function ParesImpares() {

    let numeros = [];
    let pares = 0;
    let impares = 0;


    for ( i = 0; i < 10; i++) {
         num = parseInt(prompt(`Digite o ${i + 1}º número:`));
        numeros.push(num);

        if (num % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }

    resultado = "Números digitados:\n";
    for (i = 0; i < numeros.length; i++) {
        tipo = (numeros[i] % 2 === 0) ? "PAR" : "IMPAR";
        resultado += `${numeros[i]} - ${tipo}\n`;
    }

    alert(resultado);
}