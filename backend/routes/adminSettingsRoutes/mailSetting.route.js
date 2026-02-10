import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  deleteMailSetting,
  editMailSetting,
  getMailSetting,
} from "../../controllers/adminSettingsControllers/mailSetting.controller.js";
import { isAdmin } from "../../middlewares/isAdmin.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const mailSettingRouter = express.Router();

//! Get Mail Setting (private)
mailSettingRouter.get("/get", isLoggedIn, tenantResolver, getMailSetting);

//! Edit Mail Setting (private)
mailSettingRouter.put("/update", isLoggedIn, tenantResolver, editMailSetting);

//! Delete Mail Setting (private)
mailSettingRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteMailSetting);
