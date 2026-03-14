export interface Hero {
    id: number;
    name: string;
    owner: Owner;
}

// type Owner = 'DC' | 'Marvel';
// enum Owner {
//     DC, //0 // Esto sería su valor
//     Marvel //1
// }

export enum Owner {
    DC = 'DC', //DC // Esto sería su valor
    Marvel = 'Marvel', //Marvel
}

export const heroes: Hero[] = [
    {
        id: 1,
        name: 'Batman',
        owner: Owner.DC,
        // si se ocupa el primero enum
        // owner: 0 o 1 - 
        // Se ocupa para el primer enum o segundo 
        // owner: Owner.DC o Owner.Marvel
    },
    {
        id: 2,
        name: 'Spiderman',
        owner: Owner.Marvel,
    },
    {
        id: 3,
        name: 'Superman',
        owner: Owner.DC,
    },
    {
        id: 4,
        name: 'Flash',
        owner: Owner.DC,
    },
    {
        id: 5,
        name: 'Wolverine',
        owner: Owner.Marvel,
    },
    {
        id: 6,
        name: 'Iron Man',
        owner: Owner.Marvel
    }
];

// export default heroes;