interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address?: Address;
};
interface Address {
    cp: string;
    city: string;
}
const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 29,
    address: {
        cp: '96240',
        city: 'New York'
    }
};

//colocar el cursor en la variable y presionar F2 para renombrar el nombre
// de la variable u objeto

console.log(ironman);


// const spiderman = { ...ironman }
// const spiderman = structuredClone(ironman);
/* con el operador ... (spread), indica que las properties que están dentro de ironman,
 las esparza dentro de spiderman. Eso hace que rompa la referencia  al primer nivel y
 ya se tiene variables separadas.
 Sin ese operador, toda modificación que sufra ironman o spiderman
 estarían siendo afectado por uno u otro porque están apuntando a la misma referencia en memoria.

  Nota: Cuando se refiere al primer nivel quiere decir que solo puede modificar
 las variables como firstName, lastName y age. Address como es un objeto y
 viene siendo como el segundo nivel y no rompe esa regla el operador ...
 Para poder crear un objeto similar o clonar se usa structuredClone(ironman)
 y se podrá manipular todas las properties por separado, ya que es un clon exacto
*/

// spiderman.firstName = 'Peter';
// spiderman.lastName = 'Parker';
// spiderman.address.cp = 7600;
// spiderman.address.city = 'Chicago';
// console.log(ironman, spiderman);
