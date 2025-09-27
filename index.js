const express = require("express")
const app = express()
const path = require("path")

app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {
    res.send("Express JS")
})
// getting hello
app.get("/hello", (req, res) => {
    res.type("text/plain").send("Hello Express")
})

app.get("/user", (req, res) => {
    const firstName = req.query.firstName || "koorosh"
    const lastName = req.query.lastName || "Farvardin"
    res.json({firstName, lastName})
})

// post user

app.post("/user/:firstName/:lastName", (req, res) => {
    const { firstName, lastName} = req.params
    res.json({firstName, lastName})
})

app.post("/users", (req, res) => {
    const users = Array.isArray(req.body) ? req.body : []
    res.json(users)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server run on localhsot:${PORT}`)
})