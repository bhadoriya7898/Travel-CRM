import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  deleteWeatherSetting,
  editWeatherSetting,
  getWeatherSetting,
} from "../../controllers/adminSettingsControllers/weatherSetting.controller.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const weatherSettingRouter = express.Router();

//! Get Weather Setting (private)
weatherSettingRouter.get("/get", isLoggedIn, checkUserType, getWeatherSetting);

//! Edit Weather Setting (private)
weatherSettingRouter.put(
  "/update",
  isLoggedIn,
  checkUserType,
  editWeatherSetting
);

//! Delete Weather Setting (private)
weatherSettingRouter.delete(
  "/delete",
  isLoggedIn,
  isAdmin,
  deleteWeatherSetting
);
