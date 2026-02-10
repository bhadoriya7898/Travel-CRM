import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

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
packageThemeRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getPackageTheme);

//! Get Package Theme By Branch (private)
packageThemeRouter.get("/get/:branch", isLoggedIn, tenantResolver, getPackageThemeByBranch);

//! Add Package Theme (private)
packageThemeRouter.post(
  "/create",
  isLoggedIn,
  tenantResolver,
  upload.single("image"),
  checkUserType,
  addPackageTheme
);

//! Edit Package Theme (private)
packageThemeRouter.put("/update", isLoggedIn, tenantResolver, checkUserType, editPackageTheme);

//! Delete Package Theme (private)
packageThemeRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deletePackageTheme);
