const cors = require("cors")
const express = require("express")
const routes = require("./routes")

const app = express()

app.use(cors())
app.use(express.json())

app.use(routes)
app.get("/test", (req,res) => {
    res.send("This is a test that I can see.")
})

module.exports = app