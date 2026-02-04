import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  getCorporateById,
  getCorporates,
} from "../../controllers/corporateController/corporate.controller.js";

export const corporateRouter = Router();

corporateRouter.get("/get", isLoggedIn, tenantResolver, getAllowedRoles, getCorporates);
corporateRouter.get("/get/:corporateId", isLoggedIn, tenantResolver, getCorporateById);
