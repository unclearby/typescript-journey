type Tuples = [
    x: number, 
    y: number, 
    z: number
]

function add3DCoordinate(c1: Tuples, c2: Tuples): Tuples {
    return [c1[0] + c2[0], c1[1] + c2[1], c1[2] + c2[2]];
}

console.log(add3DCoordinate([0, 100, 0], [10, 20, 30])); // [ 10, 120, 30 ]

function useState<T>(initial: T): [() => T, (v: T) => void] {
    let Str: T = initial;

    return [
        () => Str as T,
        (value: T) => {
            Str = value as T;
        }
    ]
}

const [Description, setDescription] = useState<string>(null);

console.log(Description()); // null

setDescription("Description");

console.log(Description()); // Description