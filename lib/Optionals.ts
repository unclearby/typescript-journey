export function PrintIngredient(Quantity: number, Ingredient: string, Extra?: string) {
    console.log(`${Quantity} ${Ingredient} ${Extra ? ` ${Extra}` : ' '}`);
}

PrintIngredient(2, 'Burger');
PrintIngredient(4, 'Soda', 'Extra Details');

interface Person {
    UniqueId: string;
    OptionalProperty?: {
        Age?: number;
        Posta?: string;
    }
}

function GetPerson(person: Person): string | null {
    if(Object.hasOwn(person.OptionalProperty, 'Posta')) { // if(person.OptionalProperty?.Posta)
        return person.OptionalProperty.Posta;
    }

    return null
}

console.log(GetPerson({ 
    UniqueId: 'USR-001', 
    OptionalProperty: { 
        // Posta: 'arby@hassane.org'
    } 
}));

function GetPersonPosta(person: Person): string | null {
    return person?.OptionalProperty?.Posta ?? null;
}

console.log(GetPersonPosta({
    UniqueId: 'USR-001', 
    OptionalProperty: { 
        // Posta: 'arby@hassane.org'
    } 
}))

function addPerson(x: number, y: number, cn?: () => void) {
    console.log([x, y]);

    cn?.();
}

addPerson(1, 2, () => {
    console.log('Function Called');
})
