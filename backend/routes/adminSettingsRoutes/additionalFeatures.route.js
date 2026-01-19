import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  getFeauture,
  toggleFeature,
} from "../../controllers/adminSettingsControllers/additionalFeatures.controller.js";
import { checkUserType } from "../../middlewares/checkUserType.js";

export const additionalFeaturesRouter = Router();

additionalFeaturesRouter.get("/", isLoggedIn, checkUserType, getFeauture);

additionalFeaturesRouter.post(
  "/toggle",
  isLoggedIn,
  checkUserType,
  toggleFeature
);
