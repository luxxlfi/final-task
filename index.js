
const express = require('express')
const hbs = require('hbs')
const path = require('path')

const app = express()
const port = 3000

hbs.registerPartials('./src/views/partials');

app.use(express.static('src'));
app.set('view engine', 'hbs')
app.set('views', './src/views');

app.get('/', (req, res) => {
    res.render('index', {
        title: 'myPerson-page'
    })
})

app.listen(port, () => {
    console.log(`Server jalan di http://localhost:${port}`)
})