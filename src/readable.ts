// Readable version of the Byte Golf entry in main.ts.
// Reads all of stdin, swaps the case of every ASCII letter, writes stdout.
import { readFileSync } from 'fs';

const input = readFileSync(0, 'utf8');
const output = input.replace(/[a-z]/gi, (letter) =>
  String.fromCharCode(letter.charCodeAt() ^ 32),
);
process.stdout.write(output);
