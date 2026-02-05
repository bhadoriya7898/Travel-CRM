import express from "express";
import { impersonateAdmin } from "../../controllers/auth/impersonate.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";

export const authRouter = express.Router();

authRouter.post("/impersonate", isLoggedIn, impersonateAdmin);
