require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("", (req, res) => {
    res.send("Hello from the other side")
})
app.get("/login", (req, res) =>{
    res.send('<h1>Login Page</h1>')
})

app.get("/service",(rq, res)=>{
    res.send("<h2>Welcome to my first express app</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
