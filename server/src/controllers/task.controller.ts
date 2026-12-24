import type { Response, Request } from "express";
import Task from "../models/task.model.js";
import mongoose from "mongoose";

export const getTask = async (req: Request,res: Response)=>{
    try {
        const tasks = await Task.find({ user: req.user!._id });

        return res.status(200).json({
            message:"Tasks fetched successfully",
            tasks
        })

    } catch (error) {
        console.log("Error in getTask:", error);

        return res.status(500).json({
        message: "Internal Server Error",
        })
    }
}

export const addTask = async (req: Request,res: Response)=>{
    try {
        const { title, description } = req.body

        if(typeof title !== "string" || !title.trim()){
            return res.status(400).json({
            message: "Title is required",
            });
        }

        if(description !== undefined && typeof description !== "string"){
            return res.status(400).json({
                message: "Description must be a string",
            });
        }

        const task = await Task.create({
            title,
            description,
            user: req.user!._id,
        })

        return res.status(201).json({
            message: "Task created successfully",
            task,
        });


    } catch (error) {
        console.log("Error in createTask:", error);

        return res.status(500).json({
        message: "Internal Server Error",
        });
    }
}

export const updateTask = async (req: Request,res: Response)=>{
    try {
        const { id } = req.params;
        const { title, description } = req.body

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                message: "Invalid task ID",
            });
        }

        if(typeof title !== "string" || !title.trim()){
            return res.status(400).json({
                message: "Title is required",
            });
        }

        if(description !== undefined && typeof description !== "string"){
            return res.status(400).json({
                message: "Description must be a string",
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                user: req.user!._id,
            },
            {
                title,
                description
            },{
                new: true,
                runValidators: true
            }
        )

        if(!task){
            return res.status(404).json({
                message: "Task not found"
            })
        }

        return res.status(200).json({
            message:"Task successfully updated",
            task
        })
        

    } catch (error) {
        console.log("Error in updateTask:", error);

        return res.status(500).json({
        message: "Internal Server Error",
        })
    }
}

export const deleteTask = async (req: Request,res: Response)=>{
    try {
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                message: "Invalid task ID",
            });
        }

        const task = await Task.findOneAndDelete({
            _id: id,
            user: req.user!._id,
        });

        if(!task){
            return res.status(404).json({
                message: "Task not found"
            })
        }

        return res.status(200).json({
            message:"Task deleted successfully",
            task
        })


    } catch (error) {
        console.log("Error in deleteTask:", error);

        return res.status(500).json({
        message: "Internal Server Error",
        })
    }
}
