import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  getApiToken,
  getApiTokenByFeature,
  updateApiToken,
} from "../../controllers/apiTokenController/apiToken.controller.js";

export const apiTokenRouter = Router();

//! GET API TOKENS :
apiTokenRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getApiToken);

//! UPDATE API TOKENS :
apiTokenRouter.post("/update", isLoggedIn, tenantResolver, checkUserType, updateApiToken);

//! GET API TOKEN BY FEATURE :
apiTokenRouter.get(
  "/get/feature",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  getApiTokenByFeature
);
