import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  getDefaultSettings,
  getDefaultSettingsByBranch,
  updateDefaultSettings,
} from "../../controllers/defaullSettingsController/defaultSettings.controller.js";
import { upload } from "../../config/multer.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const defaultSettingsRouter = express.Router();

//! Update Settings(private)
defaultSettingsRouter.put(
  "/update",
  isLoggedIn,
  checkUserType,
  tenantResolver,
  upload.single("image"),
  updateDefaultSettings
);

//! Get Settings(private)
defaultSettingsRouter.get("/get", isLoggedIn, tenantResolver, getDefaultSettings);

//! Get Settings By Branch(private)
defaultSettingsRouter.get(
  "/get/:branch",
  isLoggedIn,
  tenantResolver,
  getDefaultSettingsByBranch
);
