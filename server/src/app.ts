import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import taskRouter from "./routes/task.route.js";
import authRouter from "./routes/authRouter.js";
import { protectRoute } from "./middleware/protectRoute.middleware.js";
import path from "path";
import { config } from "./config/config.js";

const app = express();
const projectRoot = path.resolve();

app.use(express.json());
app.use(cookieParser());

if (config.NODE_ENV === "development") {
  app.use(
    cors({
      origin: "http://localhost:3000",
      credentials: true,
    }),
  );
}

app.use(express.static(path.join(projectRoot, "../client/dist")));

app.use("/api/auth", authRouter);
app.use("/api/tasks", protectRoute, taskRouter);

if (config.NODE_ENV === "production") {
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(projectRoot, "../client/dist/index.html"));
  });
}

export default app;
