import express from "express";
import { protectRoute } from "../middleware/protectRoute.middleware.js";
import {
  register,
  login,
  logout,
  checkAuth,
} from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/log-in", login);
authRouter.post("/log-out", logout);
authRouter.get("/check", protectRoute, checkAuth);

export default authRouter;
