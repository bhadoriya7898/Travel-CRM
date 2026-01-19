import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  getEmailTemplateByType,
  updateEmailTemplate,
} from "../../controllers/adminSettingsControllers/emailTemplate.controller.js";

export const emailTemplateRouter = Router();

emailTemplateRouter.post("/", isLoggedIn, checkUserType, updateEmailTemplate);

emailTemplateRouter.get(
  "/get",
  isLoggedIn,
  checkUserType,
  getEmailTemplateByType
);
