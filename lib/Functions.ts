function addInt(a: number, b: number): number {
    return a + b;
}

export default addInt;

export const addString = (Txt: string, SecondTxt: string= ' '): string => `${Txt}${SecondTxt}`;

export function FunctionArguments(Text: string, ...Arguments: string[]) {
    return `${Text} ${Arguments.join(' ')}`;
}