// 1. Taulukko
const bookArray = [
    { id_book: 1, name: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884" },
    { id_book: 2, name: "The Pragmatic Programmer", author: "Andrew Hunt", isbn: "978-0135957059" },
    { id_book: 3, name: "Eloquent JavaScript", author: "Marijn Haverbeke", isbn: "978-1593279509" }
];

// 2. Tuloste
console.log(typeof bookArray);

// 3. Tulostaa koko taulukon
console.log(bookArray);

// 4. Tulostaa ekan rivin eli rivin 0
console.log(bookArray[0]);

// 5. Tulostaa ekan kirjan nimen
console.log(bookArray[0].name);

// 6. Tulostaa rivien määrän
console.log(bookArray.length);

// 7. Tulostaa kirjojen nimet
for (const book of bookArray) {
    console.log(book.name);
}