// crea una escalera usando el #
// La n indica cuántos niveles tendrá la escalera
function createStaircase(n) {

    // controla la cantidad de filas de la escalera
    for (let i = 1; i <= n; i++) {

        // "#".repeat(i) repite el símbolo # la cantidad de veces
        // Cada vuelta aumenta la cantidad de #
        console.log("#".repeat(i));
    }
}
// generará una escalera de 3 niveles
createStaircase(3);