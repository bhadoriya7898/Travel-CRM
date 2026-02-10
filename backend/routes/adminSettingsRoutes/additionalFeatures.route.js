import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  getFeauture,
  toggleFeature,
} from "../../controllers/adminSettingsControllers/additionalFeatures.controller.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const additionalFeaturesRouter = Router();

additionalFeaturesRouter.get("/", isLoggedIn, tenantResolver, checkUserType, getFeauture);

additionalFeaturesRouter.post(
  "/toggle",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  toggleFeature
);
