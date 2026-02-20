import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import { getToursReport } from "../../controllers/reportsController/tours.controller.js";

export const toursRouter = Router();

toursRouter.get("/get", isLoggedIn, tenantResolver, getToursReport);
