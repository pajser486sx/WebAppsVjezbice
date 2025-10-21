const express = require("express")

const app = express()

const PORT = 3000;

// predkoraci:
// git clone <repo>
// cd u taj repo
// npm init -y
// npm install express
// napraviti index.js

app.listen(PORT, (error) => {
    if (error) {
        console.log("Nečem startati!!!")
    }
        else {
            console.log(`Hello! Slušam na ${PORT}`)
        }
    }
)
// backticks = alt + 96
//console.log(app);
