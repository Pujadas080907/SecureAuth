import User from "../model/User.js";
import { asyncHandler } from "../Middlewares/asyncHandler.js";
import bcrypt from "bcrypt";


export const UserSignup = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email});

    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "User already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
        name, 
        email, 
        password: hashedPassword 
    });


    return res.status(201).json({
        success: true,
        message: "User created successfully",
        user: newUser
    });
});

export default UserSignup;