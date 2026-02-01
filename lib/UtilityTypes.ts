interface FunctionProps {
    propertyString: string;
    propertyInt: number;
    propertyBoolean: boolean;
    propertyError: Error | TypeError | RangeError;
    propertyAny: any;
    properyBigInt: bigint;
    properyUndefined: undefined;
}

export type NoError = Omit<FunctionProps, 'propertyError'>;
const NoErrorObject: NoError = { /** There no issues. */
    propertyAny: 1 / 1,
    propertyBoolean: true,
    propertyInt: 1,
    propertyString: '',
    properyBigInt: 1n,
    properyUndefined: undefined
}

export type ErrorAndInt = Pick<FunctionProps, 'propertyError' | 'propertyInt'>;
const ErrorAndIntObject: ErrorAndInt = { /** There no issues. */
    propertyError: new TypeError(""),
    propertyInt: 1
}

export type FunctionOptionalProps = Partial<FunctionProps>;
const FunctionOptionalPropsObject: FunctionOptionalProps = { /** There no issues. */ }


export type FunctionRequiredProps = Required<FunctionOptionalProps>;
const FunctionRequiredPropsObject: FunctionRequiredProps = { /** There no issues. */
    propertyAny: 1 / 1,
    propertyBoolean: true,
    propertyInt: 1,
    propertyString: '',
    properyBigInt: 1n,
    properyUndefined: undefined,
    propertyError: new Error('')
}


export type Person = {
    UniqueId: string;
    Picture: string;
    Cover: string;
    Bio: string;
    JoinedAt: Date;
    UpdatedAt: Date;
}

const Usrs: Person[] = [
    {
        UniqueId: 'Usr-001',
        Picture: "https://cdn.arby.in/avatars/1",
        Cover: "https://cdn.arby.in/covers/1",
        Bio: "Passionate TypeScript developer exploring the world of decorators.",
        JoinedAt: new Date('2025-01-01'),
        UpdatedAt: new Date()
    },
    {
        UniqueId: 'Usr-002',
        Picture: "https://cdn.arby.in/avatars/2",
        Cover: "https://cdn.arby.in/covers/2",
        Bio: "UI/UX Designer who loves clean interfaces and code.",
        JoinedAt: new Date('2025-01-15'),
        UpdatedAt: new Date()
    }
]

export type ReturnType = Record<Person['UniqueId'], Omit<Person, 'UniqueId'>>;
export function findById(usrs: Person[]): ReturnType {
    return usrs.reduce((a, b) => {
        const { UniqueId, ...Usr } = b;

        return {
            ...a,
            [UniqueId]: Usr
        }
    }, {} as ReturnType)
}

console.log(findById(Usrs));




export function ArrayMap<DataType, KeyType extends keyof DataType>(Arr: DataType[], Key: KeyType): DataType[KeyType][] {
    return Arr.map((v) => v[Key]);
}

ArrayMap([{
    A: 1, B: 2,
    C: 3, D: 3
}, {
    E: 4
}], 'E');