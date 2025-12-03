import express from 'express'
import dotenv from 'dotenv'
import connectToDB from './config/connectToDb.js'
import cors from "cors"
import roomRouter from './routers/RoomRouter.js'
import router from './routers/packageRoutes.js'

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors());

connectToDB();

app.get("/", (req, res) => {
   return res.status(200).json({ message: "welcome to app" })
})
app.use("/room",roomRouter)
app.use("/package",router)

app.listen(process.env.PORT,() => {
    console.log(`App running: http://localhost:${process.env.PORT}`);
})
