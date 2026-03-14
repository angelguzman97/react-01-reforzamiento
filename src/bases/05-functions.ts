// Primera manera de usa funciones
function greet(name: string): string {
    return `Hola, ${name}!!\n`;
}

// Segunda manera de funciones - función de flecha (arrow function)
const greet2 = (name: string): string => {
    return `Hola, ${name}!!\n`;
}
const greet3 = (name: string) => `Hola, ${name}!!\n`;

const message = greet('Gokú');
const message2 = greet2('Vegeta');
const message3 = greet3('Piccolo');

console.log(message, message2, message3);

interface User {
    uid: string;
    username: string;
}

function getUser(): User {
    return {
        uid: 'ABC-123',
        username: 'Chikilin97',
    };
}

const getUser2 = () => {
    return {
        uid: 'ABC-123',
        username: 'ChikilinGuzman97',
    };
}
const getUser3 = () => ({
    uid: 'ABC-123',
    username: 'Chikilin_Guzman97',
}); // Se les coloca un paréntesis para indicar que es un return implícito, es decir, un object


const user = getUser();
const user2 = getUser2();
const user3 = getUser3();

console.log(user, user2, user3);

const myNumbers: number[] = [1,2,3,4,5];
// Formas de iterar un arreglo con funciones
myNumbers.forEach(function (value) {
    console.log({value});
});

myNumbers.forEach((value) => {
    console.log({value});
});

/* El foreach funciona de la siguente manera
 Ver ejemplos reales de GitHub

 (method) Array<number>.forEach(callbackfn: (value: number, index: number, array: number[]) => void, thisArg?: any): void
*/
// Esto es lo mismo
//  myNumbers.forEach(console.log);

 myNumbers.forEach(function (value:number, index: number, arr: number[]) {
    console.log(value, index, arr);
 });


