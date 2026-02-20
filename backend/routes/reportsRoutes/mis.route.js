import { Router } from "express";
import { getMisReport } from "../../controllers/reportsController/mis.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const misRouter = Router();

misRouter.get("/get", isLoggedIn, tenantResolver, getMisReport);
