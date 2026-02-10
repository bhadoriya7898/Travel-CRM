import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addActivitiesByExcel,
  addActivity,
  deleteActivity,
  editActivity,
  getActivities,
  updateActivityPrice,
  getActivitiesByBranch,
  getActivitiesByBranchAndDate,
} from "../../controllers/adminSettingsControllers/activity.controller.js";
import { upload } from "../../config/multer.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const activityRouter = express.Router();

//! Get Activities (private)
activityRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getActivities);

//! Get Activities By Branch (private)
activityRouter.get("/get/:branch", isLoggedIn, tenantResolver, getActivitiesByBranch);

//! Get Activities By Branch & Date (private)
activityRouter.get(
  "/get/branch/date",
  isLoggedIn,
  tenantResolver,
  getActivitiesByBranchAndDate
);

//! Add Activities (private)
activityRouter.post(
  "/create",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  addActivity
);

//! Add Activities By Excel (private)
activityRouter.post(
  "/create/excel/:branchId/:supplierId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addActivitiesByExcel
);

//! Edit Activities (private)
activityRouter.put(
  "/update",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  editActivity
);

//! Update Activities (private)
activityRouter.put(
  "/update/:activityId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  updateActivityPrice
);

//! Delete Activities (private)
activityRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteActivity);
