import express from "express";
import {
  createCompanyAndAdmin,
  getAllAdminsAndCompanies,
  toggleCompanyStatus,
} from "../../controllers/companyController/company.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";


export const companyRouter = express.Router();

companyRouter.post("/create", isLoggedIn, checkUserType(["superAdmin"]), createCompanyAndAdmin);
companyRouter.get("/all", isLoggedIn,checkUserType(["superAdmin"]), getAllAdminsAndCompanies);
companyRouter.put("/:id/status", isLoggedIn, checkUserType(["superAdmin"]), toggleCompanyStatus);
