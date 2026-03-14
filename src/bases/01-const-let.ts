const firstName = 'Angel';
const lastName: string = 'Guzmán';
let secondName = 'Teodoro';
// Cuando se usa const sin especificar el tipo de dato, toma el valor asignado como el tipo de dato.
// ej. const firstName: "Angel"
// Y para que tome el tipo de dato que se maneja, se le coloca el tipo de dato con :
// let como sabe que se puede cambiar el valor, ya reconoce que tipo de dato es que se va a manejar.
// también permite introducir un valor de diferente tipo de dato, aunque marque error, lo toma.
// secondName = 10;


let diceNumber = 5;
diceNumber = 3;

const containsLetterZ = lastName.includes('z');

//Imprimir con {} permite ver la variable y su valor
//{containsLetterZ: true}
console.log({ containsLetterZ, diceNumber, firstName, lastName, secondName });

