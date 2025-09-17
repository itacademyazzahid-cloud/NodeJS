const path = require('path')
const express = require('express')
const app = express()
const PORT = 3000;



const publicDirectoryPath = path.join(__dirname, '../public') 
app.use(express.static(publicDirectoryPath)) 

app.set('view engine', 'hbs')

app.get('/', (req, res) => {
    res.send('<h1>I Love Kashmir</h1>')

})
// app.get('', (req, res) => { 
// res.send('Hello express!') 
// }) 
app.get('/weather', (req, res) => {
    res.send({
        forecast: 'It is snowing',
        location: 'Philadelphia'
    })
})


app.listen(PORT, () => {
    console.log(`Server is up on port ${PORT}.`)
}) 
