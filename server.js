const express = require("express")
const fs = require("fs")
const formidable = require("formidable")
const path = require("path")

const app = express()

const hbs = require("express-handlebars")

app.engine("hbs", hbs.engine({ extname: ".hbs" }))
app.set("view engine", "hbs")
app.set("views", "./views")

app.use(express.static("public"))
app.use(express.json())

// z1


app.get("/index01", (req, res) => {

    res.render("index01")

})

app.post("/create", (req, res) => {

    const form = formidable({})

    form.parse(req, (err, fields) => {

        const name = fields.name

        fs.mkdirSync("folders/" + name)

        res.redirect("/index01")

    })

})


// z2

app.get("/index02", (req, res) => {

    const newName = req.query.name

    if (newName) {

        fs.rename("folders/xyz", "folders/" + newName, (err) => {

            if (err)
                res.render("index02", { msg: "error" })
            else
                res.render("index02", { msg: "ok" })

        })

    }
    else {

        res.render("index02")

    }

})


// z3

app.get("/index03", (req, res) => {

    res.render("index03")

})

app.get("/json", (req, res) => {

    const data = fs.readFileSync("json/data.json")

    res.send(data)

})



app.get("/index04", (req, res) => {

    res.render("index04")

})

app.get("/txt", (req, res) => {

    const data = fs.readFileSync("txt/data.txt", "utf8")

    res.send(data)

})

app.post("/save", (req, res) => {

    const w = req.body.w
    const h = req.body.h

    fs.appendFileSync("txt/data.txt", "\n" + w + "," + h)

    res.send("ok")

})



app.listen(3000)
