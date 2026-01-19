import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  dashboardSearch,
  getDashboardData,
} from "../../controllers/dashboardController/dashboard.controller.js";

export const dashBoardRouter = Router();

dashBoardRouter.get("/get", isLoggedIn, getDashboardData);

dashBoardRouter.get("/search", isLoggedIn, dashboardSearch);
