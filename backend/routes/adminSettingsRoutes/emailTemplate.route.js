import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  getEmailTemplateByType,
  updateEmailTemplate,
} from "../../controllers/adminSettingsControllers/emailTemplate.controller.js";

export const emailTemplateRouter = Router();

emailTemplateRouter.post("/", isLoggedIn, tenantResolver, checkUserType, updateEmailTemplate);

emailTemplateRouter.get(
  "/get",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  getEmailTemplateByType
);
