const characterNames = ['Gokú', 'Vegeta', 'Trunks'];

// const [p1, p2, p3] = characterNames;
// const [, p2,] = characterNames; //Obtener el segundo arreglo
const [, , trunks] = characterNames;

// console.log({ trunks });

const returnArrayFn = () => {
    return ['ABC', 123] as const; // indica que primero devuelve un 
    // string y despues un number. el as const es para definir cada parte del arreglo
}

const [letters, numbers] = returnArrayFn();

// console.log(letters, numbers);

/// Tarea
/* 
Crea una función llamada useState. Debe cumplir con los siguientes requisitos:
La función debe llamarse useState.

Debe retornar un arreglo con dos elementos:

#1 - Un string (el valor inicial).

#2 - Una función anónima de flecha que:

- Recibe un string.
- Imprime ese string en consola.

*/

const useState = (name: string) => {
    return [name, (name1: string) => {
        console.log(name1)
    }
    ] as const;
}

const [name, setName] = useState('bety');

console.log(name);
setName('angel');


