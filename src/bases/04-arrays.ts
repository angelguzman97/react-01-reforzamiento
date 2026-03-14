// const myArray = [1,2,3,'4',5]; // Arrays no permitido
const myArray: number[] = [1,2,3,4,5]; // Arrays definido de tipo number

// myArray.push(10);
// myArray.push(11);
// const myArray2 = myArray;
// Para poder manipular o esparcir los datos de un array
// Se usa con [] y con el spread ... 
// eso evita apuntar a la misma referencia en memoria
// y no altera uno al otro
const myArray2 = [...myArray];
myArray2.push(7)
console.log({myArray, myArray2});

// for(const myNumber of myArray) {
//      console.log(myNumber + ': algo'); // Lo toma porque es un string y solo concatena
//     console.log(myNumber + 10); // Error porque intenta hacer una operación

// }


