import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  deleteMailSetting,
  editMailSetting,
  getMailSetting,
} from "../../controllers/adminSettingsControllers/mailSetting.controller.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const mailSettingRouter = express.Router();

//! Get Mail Setting (private)
mailSettingRouter.get("/get", isLoggedIn, getMailSetting);

//! Edit Mail Setting (private)
mailSettingRouter.put("/update", isLoggedIn, editMailSetting);

//! Delete Mail Setting (private)
mailSettingRouter.delete("/delete", isLoggedIn, isAdmin, deleteMailSetting);
