import { heroes, Owner, type Hero } from "../data/heroes.data"

const getHeroById = (id: number): Hero | undefined => {
    const hero = heroes.find((hero) => {
        return hero.id == id;
    });

    // if (!hero) {
    //     throw new Error(`No existe un héroe con el id ${id}`);
    // }

    return hero;
}

// export const getHeroByOwner = (owner: Owner): Hero[] => {
//     const herosByOwner = heroes.filter((hero) =>  hero.owner == owner);

//     return herosByOwner;
// }

export const getHeroByOwner = (owner: Owner): Hero[] => (heroes.filter((hero) => hero.owner == owner));
// console.log(getHeroById(7));

// Tarea
/*
getHeroesByOwner => Hero[]
Filtrar héroes por su propietario
@param Owner - El propietario por el cual filtrar (DC)
@returns Array de héroes petenecientes al propietario
*/


