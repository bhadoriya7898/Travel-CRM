import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  getProfitLossData,
  getProfitLossDataByBranch,
} from "../../controllers/reportsController/profitLoss.controller.js";

export const profitLossRouter = Router();

profitLossRouter.get("/get", isLoggedIn, tenantResolver, getProfitLossData);
profitLossRouter.get(
  "/get/branch/:branchId",
  isLoggedIn,
  tenantResolver,
  getProfitLossDataByBranch
);
