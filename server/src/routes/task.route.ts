import express  from "express";
import { getTask, addTask, updateTask, deleteTask } from "../controllers/task.controller.js";

const taskRouter = express.Router();

taskRouter.get('/',getTask);
taskRouter.post('/',addTask);
taskRouter.put('/:id',updateTask);
taskRouter.delete('/:id',deleteTask);

export default taskRouter;