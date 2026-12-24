import jwt from 'jsonwebtoken'
import User from '../models/user.model.js';
import { config } from '../config/config.js';

import type { Request, Response, NextFunction } from "express";

export const protectRoute = async (req: Request,res: Response,next: NextFunction) =>{
    try {
        const token = req.cookies.jwt;

        if(!token){
            return res.status(401).json({
                message: "Unauthorized - Token not Provided"
            })
        }

        let decoded;
        try {
            decoded = jwt.verify(token, config.JWT_SECRET!);
        } catch (error) {
            return res.status(401).json({
                message: "Unauthorized - Invalid Token"
            })
        }

        if(typeof decoded === "string" || !decoded.userId){
            return res.status(401).json({
                message: "Unauthorized - Invalid Token"
            })
        }

        const user = await User.findById(decoded.userId).select("-password");

        if(!user){
            return res.status(404).json({
                message: "User not found"
            })
        }

        req.user = user;
        
        next()

    } catch (error) {
    
        console.log("Error in protectRoute middleware:", error);
        return res.status(500).json({
            message: "Internal Server Error"
        })
    
    }
}