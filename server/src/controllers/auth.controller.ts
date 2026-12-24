import { type Request, type Response } from "express";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/token.js";

export const register = async (req: Request,res: Response)=>{
    try {
        const { name, email, password } = req.body

        if(!name || !email || !password){
            return res.status(400).json({
                message: "All Fields Are Required"
            })
        }

        if(password.length < 6){
            return res.status(400).json({
                message: "minimum length required for password is 6 characters"
            })
        }

        const user = await User.findOne({email})

        if(user){
            return res.status(409).json({
                message:"username or email is already taken"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })

        await newUser.save();

        if(newUser){
            generateToken(newUser._id.toString(),res);

            res.status(200).json({
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
            })
        }
        else{
            res.status(400).json({
                message: "Invalid User credentials"
            });
        }


    } catch (error) {
        console.log("Sign Up error");

        if (error instanceof Error) {
            console.log(error.message);
        }

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}

export const login = async (req: Request,res: Response)=>{
    const { password, email } = req.body;

    try {

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if(!user){
            return res.status(401).json({
                message:"Email is not registered"
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if(!isPasswordCorrect){
            return res.status(401).json({
                message:"Invalid Credentials"
            })
        }

        generateToken(user._id.toString(),res);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
        })
    }
        

    catch (error) {
        console.log("Log In error");
        
        if (error instanceof Error) {
            console.log(error.message);
        }

        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const logout = async (req: Request,res: Response)=>{
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
        });
        res.status(200).json({
            message: "Logged Out Successfully"
        })
        //BETTER METHOD BELOW 

        // res.clearCookie("jwt", {
        //     httpOnly: true,
        //     secure: process.env.NODE_ENV === "production",
        //     sameSite: "strict"
        // });

    } catch (error) {
        console.log("Log Out error");
        
        if (error instanceof Error) {
            console.log(error.message);
        }
        
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export const checkAuth = (req: Request, res: Response) => {
    const user = req.user;

    if (!user) {
        return res.status(401).json({
            message: "Unauthorized",
        });
    }

    return res.status(200).json({
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
    });
};
