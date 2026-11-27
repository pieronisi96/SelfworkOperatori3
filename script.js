// Input delle due variabili e conversione in un tipo number
let variabile1 = Number(prompt("Inserisci il primo valore: "));
//console.log(typeof variabile1);
let variabile2 = Number(prompt("Inserisci il secondo valore: "));

// Svolgimento delle operazioni
let somma = variabile1 + variabile2;
let sottrazione = variabile1 - variabile2;
let moltiplicazione = variabile1 * variabile2;
let divisione = variabile1 / variabile2;
let potenza = variabile1 ** variabile2;

// Stampa in console dei risultati con interpolazione
console.log(`Con i numeri da te scelti, i risultati delle varie operazioni sono: somma ${somma}, sottrazione ${sottrazione}, moltiplicazione ${moltiplicazione.toFixed(2)}, divisione ${divisione.toFixed(2)}, potenza ${potenza}`);