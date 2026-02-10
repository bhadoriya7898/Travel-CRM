import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addMealPlan,
  addMealPlansByExcel,
  deleteMealPlan,
  editMealPlan,
  getMealPlans,
  getMealPlansByBranch,
} from "../../controllers/adminSettingsControllers/mealPlan.controller.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const mealPlanRouter = express.Router();

//! Get MealPlans (private)
mealPlanRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getMealPlans);

//! Get MealPlans By Branch (private)
mealPlanRouter.get("/get/:branch", isLoggedIn, tenantResolver, getMealPlansByBranch);

//! Add MealPlans (private)
mealPlanRouter.post("/create", isLoggedIn, tenantResolver, checkUserType, addMealPlan);

//! Add MealPlans By Excel (private)
mealPlanRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addMealPlansByExcel
);

//! Edit MealPlans (private)
mealPlanRouter.put("/update", isLoggedIn, tenantResolver, checkUserType, editMealPlan);

//! Delete Meal Plan (private)
mealPlanRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteMealPlan);
