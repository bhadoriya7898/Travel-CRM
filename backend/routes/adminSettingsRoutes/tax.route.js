import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  addTax,
  editTax,
  getTaxes,
  getTaxesByBranch,
} from "../../controllers/adminSettingsControllers/tax.controller.js";

export const taxRouter = Router();

taxRouter.post("/create", isLoggedIn, checkUserType, addTax);

taxRouter.put("/update/:taxId", isLoggedIn, checkUserType, editTax);

taxRouter.get("/get/:branchId", isLoggedIn, getTaxesByBranch);

taxRouter.get("/get", isLoggedIn, getTaxes);
