interface Pet {
    Type: 'Cat' | 'Rabbit' | 'Rat' | (string & {});
    Age: number;
}

function AddPet(type: Pet['Type'], age: number): Readonly<Pet> {
    return {
        Type: type,
        Age: age
    } as Readonly<Pet>;
}

const ThePet = AddPet('Rabbit', 50);

console.log(ThePet); // { Type: "Rabbit", Age: 50 }

// ThePet.Type = "Lion" // You can not change it.

