/**
 * Dados de entrada para teste do programa.
 */
const atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];


/**
 * Recebe as notas de um atleta e calcula a média válida
 * desconsiderando a maior e a menor nota obtida.
 * @param {Array} notas As notas do atleta
 * @returns {Number} A média do atleta
 */
const calcularMedia = (notas) => {
    const notasConsideradas = [...notas].sort((a, b) => a - b).slice(1, notas.length - 1);
    const somaDasNotas = notasConsideradas.reduce((total, nota) => total += nota, 0);
    const mediaValida = (somaDasNotas / notasConsideradas.length);
    return mediaValida;
}

const verificarNotas = (notas) => {
    return !notas.some(nota => nota < 1 || nota > 10);
}

/**
 * Processa a lista de atletas, calcula a média de cada um e exibe o resultado no console.
 * @param {Array} atletas Array de objetos contendo o nome e as notas dos atletas
 */
const exibirResultados = (atletas) => {
    for (let atleta of atletas) {

        if (!verificarNotas(atleta.notas)) {
            console.log(`Erro: O atleta ${atleta.nome} possui notas inválidas. Processamento pulado.`)
            console.log('As notas devem ser de 1 à 10.\n');
            continue;
        }

        const mediaValida = calcularMedia(atleta.notas);
        
        console.log(`Atleta: ${atleta.nome}`);
        console.log(`Notas Obtidas: ${atleta.notas.join(" | ")}`);
        console.log(`Média Válida: ${mediaValida}\n`);
    }
};

exibirResultados(atletas);