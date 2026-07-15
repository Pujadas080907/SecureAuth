import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import  User  from "./model/User.js";
import { connectDB } from "./config/db.js";
import signupRoute from "./routes/signup-route.js";
import loginRoute from "./routes/login-route.js";
import protectedRoute from "./routes/protected-route.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

connectDB();

//routes
app.use("/api/auth", signupRoute);
app.use("/api/auth", loginRoute);
app.use("/api/auth", protectedRoute);


//start server
app.listen(PORT, ()=> {
    console.log(`server is running on http://localhost:${PORT}`);
});