import dotenv from "dotenv";
dotenv.config({
    path: './.env'
})

import { app } from './App.js'
import connectDB from './DB/db.js'

const PORT = process.env.PORT || 4000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`app listing at http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.log("db connection error", error)
    })
