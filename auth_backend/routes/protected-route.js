import express from "express";
import User from "../model/User.js";
import authenticateToken from "../Middlewares/auth-middleware.js";

const router = express.Router();

router.get("/profile", authenticateToken, async (req, res) => {

    try {
        const userId = req.user.userId;
        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        return res.status(200).json({
            success: true,
            user
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

});

export default router;