import User from "../model/User.js";
import { asyncHandler } from "../Middlewares/asyncHandler.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const UserLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
        return res.status(400).json({
            success: false,
            message: "User not found"
        });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
        return res.status(400).json({
            success: false,
            message: "Invalid credentials"
        });
    }

    const token = jwt.sign(
        {
            userId: existingUser._id,
            email: existingUser.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
    });

    return res.json({
        token, user: {  
        email: existingUser.email
    }
    });
});



export default UserLogin;