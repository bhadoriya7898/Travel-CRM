import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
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
mealPlanRouter.get("/get", isLoggedIn, checkUserType, getMealPlans);

//! Get MealPlans By Branch (private)
mealPlanRouter.get("/get/:branch", isLoggedIn, getMealPlansByBranch);

//! Add MealPlans (private)
mealPlanRouter.post("/create", isLoggedIn, checkUserType, addMealPlan);

//! Add MealPlans By Excel (private)
mealPlanRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  checkUserType,
  uploadExcel.single("excel"),
  addMealPlansByExcel
);

//! Edit MealPlans (private)
mealPlanRouter.put("/update", isLoggedIn, checkUserType, editMealPlan);

//! Delete Meal Plan (private)
mealPlanRouter.delete("/delete", isLoggedIn, isAdmin, deleteMealPlan);
