<h2><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Typescript.svg/1280px-Typescript.svg.png" width="20" height="20" />TypeScript Mastery Journey</h2>

This repository is a comprehensive documentation of my learning path in TypeScript, moving from foundational structures to advanced type manipulation and design patterns.

## Environment Setup

To replicate this environment and run the examples, install the necessary dependencies:
```sh
# Install TypeScript and Node.js type definitions as dev-dependencies
npm i -D typescript @types/node
```

## Key Concepts Explored

### 1. Advanced Structural Architectures
- **Abstract Classes vs. Interfaces:** Understanding when to use "blueprints" (Interfaces) versus "partial implementations" (Abstract Classes). 
- **Property Control**: Mastering **Required** vs **Optional** (`?`) properties and how they affect object instantiation.


### 2. The Power of Generics & Utility Types
- **Generic Constraints**: Using extends to create flexible yet safe functions.

- **Indexed Access Types**: Leveraging `T[K]` and `T[number]` to extract types from objects and arrays dynamically.

- **Utility Types**: Practical application of `Omit<T, K>`, `Record<K, T>`, and `Partial<T>`.

### 3. Professional "Tricks" & Patterns
- **Function Overloading**: Providing multiple call signatures to a single function to handle different data structures safely.

- **Decorator Factories**: Using meta-programming to add logging and validation logic to classes at definition time.

- **Template Literal Types**: Constructing complex string patterns like `#${string}` for Hex colors or `rgb(${number}, ${number}, ${number})`.

- **Array-to-Enum Pattern**: Converting constant arrays into lookup objects using Mapped Types.


## Featured Code Snippets

### The `ArrayTypes` Pattern

A sophisticated way to maintain "Single Source of Truth" by turning an array into a type-safe object.

```ts
export function ArrayTypes<T extends string, R extends [T, ...T[]]>(Keys: R): {
    [Value in R[number]]: Value;
} {
    const _Object: any = {}
    for(const Key of Keys) _Object[Key] = Key;
    return _Object;
}
```

### Type-Safe Event Emitter (Overloading)
Ensuring that specific event names are strictly tied to their respective data structures.

```ts
type QueryType = 'Add' | 'Trick';

export function Query(query: QueryType): void;
export function Query(query: QueryType, description: string): void;
export function Query(query: QueryType, description?: string): void {
    if(description) {
        console.log("Has Description")
    } else if(query) {
        console.log(query);
    }

}

Query('Add', 'Hi'); // Accepted
Query('Add'); // Accepted
```
### Learning Objectives & Rules
- **Avoid `any`**: Always strive for the most specific type possible.
- **Immutability**: Use `as const` to ensure arrays and objects are treated as literal types.
- **Scannability**: Write clean code with comments that explain the "Type Logic" as much as the "Business Logic."


### Immutability with `Readonly<T>`
One of the most powerful utility types is `Readonly`, which prevents any modification to an object after its creation.

```ts
/**
 * @interface Pet
 * Defines the structure of a pet with a clever string union trick.
 */
interface Pet {
    // (string & {}) allows for Auto-complete of specific values 
    // while still accepting any other string.
    Type: 'Cat' | 'Rabbit' | 'Rat' | (string & {});
    Age: number;
}

/**
 * @function AddPet
 * Creates a pet object and freezes its properties using Readonly.
 * @returns {Readonly<Pet>} - A pet that cannot be modified.
 */
function AddPet(type: Pet['Type'], age: number): Readonly<Pet> {
    return {
        Type: type,
        Age: age
    } as const; // Using 'as const' or 'Readonly' ensures immutability
}

const ThePet = AddPet('Rabbit', 50);

console.log(ThePet); // Output: { Type: "Rabbit", Age: 50 }

// ❌ Error: Cannot assign to 'Type' because it is a read-only property.
// ThePet.Type = "Lion";
```

### 💡 Why this "Trick" is special
1. **The `(string & {})` Trick**: This is a pro-level TypeScript move! It tells the editor to suggest `'Cat'`, `'Rabbit'`, and `'Rat'` in the auto-complete menu, but it doesn't throw an error if you type a different string like `'Lion'`.
2. `Readonly<T>`: This utility type makes every property in the interface `readonly`. It is much cleaner than adding the `readonly` keyword manually to every single line in the interface.
3. **Data Integrity**: By returning a `Readonly` object, you ensure that other parts of your program cannot accidentally change the pet's age or type, making your code easier to debug.

ℹ️ Check the `/lib` directory! > You can find more advanced TypeScript tricks, custom utility types, and experimental patterns inside the Files `/lib` folder. Each file contains specific use cases for Generics, Type Guards, and Mapped Types.

## 📂 Project Structure
```
.
├── lib/
│   ├── ArrayTypes.ts
│   ├── Basics.ts
│   ├── CallFunction.ts
│   ├── EventEmitter.ts
│   ├── FunctionOverloading.ts
│   ├── Functions.ts
│   ├── Optionals.ts
│   ├── Readonly.ts
│   ├── String.ts
│   ├── Tuples.ts
│   └── UtilityTypes.ts
├── tsconfig.json
└── package.json
```

## ✨ Acknowledgments
Made with ❤️ by [IBN AL-ARABY](https://arby.in) Always learning, always coding.

```sh
echo "# typescript-journey-" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/unclearby/typescript-journey-.git
git push -u origin main
```