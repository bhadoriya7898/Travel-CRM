import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  dashboardSearch,
  getDashboardData,
} from "../../controllers/dashboardController/dashboard.controller.js";

import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const dashBoardRouter = Router();

dashBoardRouter.get("/get", isLoggedIn, tenantResolver, getDashboardData);

dashBoardRouter.get("/search", isLoggedIn, tenantResolver, dashboardSearch);
