import express from "express";
import { createCompanyAndAdmin } from "../../controllers/companyController/company.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";

export const companyRouter = express.Router();

companyRouter.post("/create", isLoggedIn, createCompanyAndAdmin);
