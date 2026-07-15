import express from "express";

import {UserLogin} from "../controllers/login-controller.js";

const router = express.Router();

router.post("/login", UserLogin);
export default router;