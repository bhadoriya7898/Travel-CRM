import { Router } from "express";
import { getMisReport } from "../../controllers/reportsController/mis.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";

export const misRouter = Router();

misRouter.get("/get", isLoggedIn, getMisReport);
