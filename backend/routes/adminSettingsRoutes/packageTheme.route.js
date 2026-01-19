import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";

import { isAdmin } from "../../middlewares/isAdmin.js";
import {
  addPackageTheme,
  deletePackageTheme,
  editPackageTheme,
  getPackageTheme,
  getPackageThemeByBranch,
} from "../../controllers/adminSettingsControllers/packageTheme.controller.js";
import { upload } from "../../config/multer.js";

export const packageThemeRouter = express.Router();

//! Get Package Theme (private)
packageThemeRouter.get("/get", isLoggedIn, checkUserType, getPackageTheme);

//! Get Package Theme By Branch (private)
packageThemeRouter.get("/get/:branch", isLoggedIn, getPackageThemeByBranch);

//! Add Package Theme (private)
packageThemeRouter.post(
  "/create",
  isLoggedIn,
  upload.single("image"),
  checkUserType,
  addPackageTheme
);

//! Edit Package Theme (private)
packageThemeRouter.put("/update", isLoggedIn, checkUserType, editPackageTheme);

//! Delete Package Theme (private)
packageThemeRouter.delete("/delete", isLoggedIn, isAdmin, deletePackageTheme);
