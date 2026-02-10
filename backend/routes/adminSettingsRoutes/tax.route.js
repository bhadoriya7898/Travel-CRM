import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addTax,
  editTax,
  getTaxes,
  getTaxesByBranch,
} from "../../controllers/adminSettingsControllers/tax.controller.js";

export const taxRouter = Router();

taxRouter.post("/create", isLoggedIn, tenantResolver, checkUserType, addTax);

taxRouter.put("/update/:taxId", isLoggedIn, tenantResolver, checkUserType, editTax);

taxRouter.get("/get/:branchId", isLoggedIn, tenantResolver, getTaxesByBranch);

taxRouter.get("/get", isLoggedIn, tenantResolver, getTaxes);
