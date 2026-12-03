    // 2.
const book = {
    // 3.
    bookArray: [
        { id_book: 1, name: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884" },
        { id_book: 2, name: "The Pragmatic Programmer", author: "Andrew Hunt", isbn: "978-0135957059" },
        { id_book: 3, name: "Eloquent JavaScript", author: "Marijn Haverbeke", isbn: "978-1593279509" }
    ],

    // 4. a)
    getAllBooks() {
        console.log(this.bookArray);
    },

    // 4. b)
    getOneBook(x) {
        console.log(this.bookArray[x]);
    },

    // 4. c)
    addBook(id_book, name, author, isbn) {
        this.bookArray.push({
            id_book: id_book,
            name: name,
            author: author,
            isbn: isbn
        });
    }
};

// 5.
console.log("--- Kaikki kirjat ---");
book.getAllBooks();

console.log("--- Yksi kirja ---");
book.getOneBook(1);

console.log("--- Lisätään uusi kirja ja tulostetaan päivitetty lista ---");
book.addBook(4, "Testikirja", "Lassi Haukkovaara", "123-43210");
book.getAllBooks();
//testasin ajaa tämän kaikki toimii mutta uuden kirjan luonnissa nimestä jää L kirjain pois, eli tulee "assi Haukkovaara".