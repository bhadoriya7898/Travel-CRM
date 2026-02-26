import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  getOrganisationSettings,
  updateOrganisationSettings,
} from "../../controllers/organisationSettingsController/organisationSettings.controller.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const organisationSettingsRouter = express.Router();

//! Update Settings(private)
organisationSettingsRouter.put(
  "/update",
  isLoggedIn,
  checkUserType,
  tenantResolver,
  updateOrganisationSettings
);

//! Get Settings(private)
organisationSettingsRouter.get(
  "/get",
  isLoggedIn,
  checkUserType,
  tenantResolver,
  getOrganisationSettings
);
