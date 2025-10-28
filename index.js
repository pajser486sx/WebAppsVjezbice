//samostalni zadatak za vježbu 1
const express = require("express")
const app = express()
const PORT = 3000;

let korisnici = [
    { id:"1", ime:"Cheeron", prezime:"Dribble" },
    { id:"2", ime:"George", prezime:"Dribble" },
    { id:"3", ime:"Lea", prezime:"Xale" },
    { id:"4", ime:"Paja", prezime:"Vorih" },
    { id:"5", ime:"Johnny", prezime:"Bravo" }
]

app.get("/", (req, res) => { 
    console.log("pozvan je GET endpoint!")
        res.sendFile(__dirname + '/public/index.html');
})

app.get("/about", (req, res) => { 
    console.log("pozvan je GET endpoint!")
        res.sendFile(__dirname + '/public/about.html');
})

app.get("/users", (req, res) => { 
    console.log("Pozvana je ruta /users !")
        res.json(korisnici)
})

app.listen(PORT, (error) => {
    if (error) {
        console.log("Nečem startati!!!")
    }
        else {
            console.log(`Hello! Slušam na ${PORT}`)
        }
    }
)

