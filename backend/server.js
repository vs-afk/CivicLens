require("dotenv").config({ path: "./civiclens/backend/.env"})

const app = require("./src/app")
const PORT = 4000
const HOST = "127.0.0.1"

app.listen(PORT,HOST, () => {
    console.log(`[server] listening on ${HOST}:${PORT}`)
})

