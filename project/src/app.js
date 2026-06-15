import express from 'express'
import cookieParser from 'cookie-parser'
import Router from './routes/user.routes.js'
import cors from "cors"

const app = express()
app.use(
    cors(
        {
            origin:"http://localhost:5173",
            credentials:true
        }
    )
)
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(cookieParser())

app.use("/user",Router);
export{app}