const express = require("express")
const app = express()
const PORT = 3000;
// req = HTTP request
// res = HTTP response
// korisnik: web browser -> (req) 

let korisnici = [
    { "id":"1", "ime":"Cheeron", "prezime":"Dribble" },
    { "id":"2", "ime":"George", "prezime":"Dribble" },
    { "id":"3", "ime":"Lea", "prezime":"Xale" }
]

app.get("/", (req, res) => { 
    console.log("pozvan je GET endpoint!")
        res.sendFile(__dirname + '/public/about.html');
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
    // 4 ZLATNE NAREDBE ZA COMMIT KROZ TERMINAL //
                //git status
                //git add . //(dodavanje svih datoteka)
                //git commit -m "PORUKA"
                //git push

// https://drive.google.com/file/d/1F2-_y10voujNznWe3uOByiFscVcTgtM_/view
// predkoraci:
// git clone <repo>
// cd u taj repo
// npm init -y
// npm install express
// napraviti index.js

// backticks = alt + 96
//console.log(app);

// instalirati nodemon: npm install -g nodemon

// VAŽNO! AKO MI NODEMON NE DELA: samo pokrećemo naš localhost sa "node index.js"
