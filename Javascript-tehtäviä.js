import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

// a) Suurempi vai pienempi

const luku1 = Number(await rl.question("Anna eka luku: "));
const luku2 = Number(await rl.question("Anna toka luku: "));

if (Number.isNaN(luku1) || Number.isNaN(luku2)) {
    console.log("error!");
} else if (luku1 > luku2) {
    console.log(`Suurempi luku on ${luku1}.`);
} else if (luku2 > luku1) {
    console.log(`Suurempi luku on ${luku2}.`);
} else {
    console.log("Luvut ovat yhtä suuret.");
}
/*

// b) Palindromi
const syote = (await rl.question("Anna sana: ")).trim();
const vertailtava = syote.toLowerCase();
const kaannetty = vertailtava.split("").reverse().join("");

if (vertailtava === kaannetty) {
    console.log(`Sana "${syote}" on palindromi.`);
} else {
    console.log(`Sana "${syote}" ei ole palindromi.`);
}
*/

rl.close();