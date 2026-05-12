const express === require('express')

const app = express()
const port = process.env.PORT || 3000

app.get('/hello', (req, res) => {
    const greetEmoji = "👋"
    res.send('hello ${greetEmoji}')
})

app.get('/goodbye', (req, res) => {
    res.send(`goodbye ${greetEmoji}`)
)

app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})