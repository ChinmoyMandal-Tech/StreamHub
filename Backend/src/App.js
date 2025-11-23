import dotenv from "dotenv";
dotenv.config({
    path: './.env'
})
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRouter from './routes/user.routes.js'

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN ,
    credentials: true
}))



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())


app.get("/", (req, res) => {
    res.send("Hello developer")
})
app.use("/api", userRouter)

export {app}