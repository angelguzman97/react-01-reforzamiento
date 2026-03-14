/* Destructuración
En la destructuración de objetos no importa el orden.
En la destructuración de arreglos el orden es muy importante
*/

const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { key, name: ironmanName, age } = person;

console.log({ ironmanName, age, key });

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({ name, age, key, rank }: Hero) => {
    return {
        keyName: key,
        user: {
            name,
            age
        },
        rank: rank
    };
};

// const context = useContext(person);
// console.log(context);
const {
    keyName,
    rank,
    // user: { name } 
    user
} = useContext(person);

const { name } = user; //Mejor manera de desestructurar objetos anidados

console.log({ keyName, rank, name });

const user1 = { fullName: 'Tony Stark', years: 45 };

const {fullName: heroName} = user1;

console.log(heroName);





