import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  getProfitLossData,
  getProfitLossDataByBranch,
} from "../../controllers/reportsController/profitLoss.controller.js";

export const profitLossRouter = Router();

profitLossRouter.get("/get", isLoggedIn, getProfitLossData);
profitLossRouter.get(
  "/get/branch/:branchId",
  isLoggedIn,
  getProfitLossDataByBranch
);
