import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import taskRouter from "./routes/task.route.js";
import authRouter from "./routes/authRouter.js";
import { protectRoute } from "./middleware/protectRoute.middleware.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));

app.use("/api/auth", authRouter);
app.use("/api/tasks", protectRoute, taskRouter);

export default app;
