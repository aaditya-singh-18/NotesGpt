import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from './config/db.js';
import pasteRoutes from "./routes/pasteRoutes.js";
import generateRoute from "./routes/generate.js";

dotenv.config();
connectDb();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/pastes" , pasteRoutes);
app.use("/api/generate" , generateRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT ,  () => 
    console.log(`server is running at ${PORT}`)
)