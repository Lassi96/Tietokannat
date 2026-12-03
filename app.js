const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// 5. Middleware-funktio
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// 1. GET-metodi
app.get("/", (req, res) => {
    res.send("GET-metodi toimii");
});

// 2. GET-metodi yhdellä parametrilla
app.get("/books/:id", (req, res) => {
    res.send(`Parametri id: ${req.params.id}`);
});

// 3. GET-metodi kahdella parametrilla
app.get("/books/:author/:year", (req, res) => {
    res.send(`Parametrit: ${req.params.author}, ${req.params.year}`);
});

// 4. POST-metodi
app.post("/books", (req, res) => {
    res.status(201).json({
        message: "POST vastaanotettu",
        body: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Palvelin: http://localhost:${PORT}`);
});