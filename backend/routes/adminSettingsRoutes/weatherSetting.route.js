import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  deleteWeatherSetting,
  editWeatherSetting,
  getWeatherSetting,
} from "../../controllers/adminSettingsControllers/weatherSetting.controller.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const weatherSettingRouter = express.Router();

//! Get Weather Setting (private)
weatherSettingRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getWeatherSetting);

//! Edit Weather Setting (private)
weatherSettingRouter.put(
  "/update",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  editWeatherSetting
);

//! Delete Weather Setting (private)
weatherSettingRouter.delete(
  "/delete",
  isLoggedIn,
  tenantResolver,
  isAdmin,
  deleteWeatherSetting
);
