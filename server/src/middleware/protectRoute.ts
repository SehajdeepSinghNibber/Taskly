import type { Request, Response, NextFunction } from "express";

export const protectRoute = async (req: Request,res: Response,next: NextFunction) =>{
    try {
        
    } catch (error) {
        
    } finally{
        next()
    }

}