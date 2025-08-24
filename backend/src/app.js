import express from "express";
import {createServer } from "node:http";
import {Server} from "socket.io";
import {connectToSocket} from "./controllers/socketManager.js";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes/userRouter.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port",(process.env.PORT|| 8080));
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));
app.use("/api/v1/users",router); //used to specify ki kis version me kis controller me ye api jana chaiye


const start = async()=>{
    app.set("mongo_user");
    const connectionDB = await mongoose.connect("mongodb+srv://anjali25chauahn:l75N218tXdLuuTcq@cluster0.ta8nliv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
    server.listen(app.get("port"),()=>{
        console.log("server is working");
    });
}
start();