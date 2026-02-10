import asyncHandler from "express-async-handler";
import { MealPlan, mealPlanSchema } from "../../models/AdminSettings/mealPlan.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureMealPlansData,
} from "../../utils/parseExcelToJson.js";

export const addMealPlan = asyncHandler(async (req, res) => {
  const MealPlan = await req.getTenantModel("MealPlan", mealPlanSchema);

  const { name, branch, status } = req.body;

  if (!name || !branch) {
    throw new Error("Name & Branch is required !");
  }

  const mealPlan = await MealPlan.create({
    name,
    branch,
    status,
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Meal plan created successfully !",
    mealPlan,
  });
});

export const editMealPlan = asyncHandler(async (req, res) => {
  const MealPlan = await req.getTenantModel("MealPlan", mealPlanSchema);

  const { name, _id, status } = req.body;

  const updatedMealPlan = await MealPlan.findByIdAndUpdate(
    _id,
    { name, status },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Meal plan updated successfully !",
    updatedMealPlan,
  });
});

export const getMealPlans = asyncHandler(async (req, res) => {
  const MealPlan = await req.getTenantModel("MealPlan", mealPlanSchema);
  await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const mealPlans = await MealPlan.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All meal plans fetched successfully !",
      mealPlans,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const mealPlans = await MealPlan.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Meal plans fetched successfully !",
      mealPlans,
    });
  }
});

export const getMealPlansByBranch = asyncHandler(async (req, res) => {
  const MealPlan = await req.getTenantModel("MealPlan", mealPlanSchema);
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const mealPlans = await MealPlan.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Meal plans fetched successfully !",
    mealPlans,
  });
});

export const addMealPlansByExcel = asyncHandler(async (req, res) => {
  const MealPlan = await req.getTenantModel("MealPlan", mealPlanSchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);

  if (!req.file || !req.file.buffer) {
    throw new Error("File not found. Please reupload !");
  }

  const { branchId } = req.params;

  if (!branchId) {
    throw new Error("Branch id not found !");
  }

  const branchExist = await Branch.findById(branchId);

  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }

  const jsonData = parseExcelToJson(req.file.buffer);

  const data = restructureMealPlansData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id
  );

  const mealPlans = await MealPlan.create(data);

  res.json({
    success: true,
    message: "Meal plans added successfully !",
    mealPlans,
  });
});

export const deleteMealPlan = asyncHandler(async (req, res) => {
  const MealPlan = await req.getTenantModel("MealPlan", mealPlanSchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await MealPlan.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Meal plan deleted successfully !" });
});
