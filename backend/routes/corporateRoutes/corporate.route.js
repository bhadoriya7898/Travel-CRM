import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";
import {
  getCorporateById,
  getCorporates,
} from "../../controllers/corporateController/corporate.controller.js";

export const corporateRouter = Router();

corporateRouter.get("/get", isLoggedIn, getAllowedRoles, getCorporates);
corporateRouter.get("/get/:corporateId", isLoggedIn, getCorporateById);
