const express = require("express")

const app = express()
const port = process.env.PORT || 3000

app.get("/", (req, res) => {
    res.send("Welcome to the Pokémon server!")
})

app.get("/pikachu", (req, res) => {
    res.send("Pikachu is an Electric type Pokémon ⚡")
})

app.get("/charmander", (req, res) => {
    res.send("Charmander is a Fire type Pokémon 🔥")
})

app.get("/squirtle", (req, res) => {
    res.send("Squirtle is a Water type Pokémon 💧")
})

app.get("/bulbasaur", (req, res) => {
    res.send("Bulbasaur is a Grass type Pokémon 🌱")
})

app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})