import express from "express";
import {UserSignup} from "../controllers/signup-controller.js";

const router = express.Router(); 

router.post("/signup", UserSignup);

export default router;