let Paragraph: string = 'What is Lorem Ipsum? '
// const Paragraph: string = 100; // Error.

Paragraph += `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.`;
console.log(Paragraph);

const isInt = (v: any): boolean => /[0-9]/.test(v);

console.log(isInt(8));

const ParagraphSpaces: Array<string> = 'Text is here.'.split(' ');

console.log(ParagraphSpaces);

const Indexs: Record<string, number | boolean> = {
    '.Io': 1,
    '.So': 2,
    '.Jo': true
}

console.log(Indexs);

Indexs['.Org'] = true;

console.log(Indexs);

let i: number = 10;
do {
    i++;
    console.log(i);
} while(i < 10);