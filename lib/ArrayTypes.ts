export function ArrayTypes<T extends string, /** Just String Values in the Array */ R extends [T, ...T[]]>(Keys: R): {
    [Value in R[number]]: Value;
} {
    const _Object: any = {}
    for(const Key of Keys) _Object[Key] = Key;
    return _Object;
}

const UserTypes = ArrayTypes([
    'DEVELOPER'
])

console.log(UserTypes.DEVELOPER) // DEVELOPER