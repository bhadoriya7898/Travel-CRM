import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addCurrenciesByExcel,
  addCurrency,
  deleteCurrency,
  editCurrency,
  getCurrencies,
  getCurrenciesByBranch,
} from "../../controllers/adminSettingsControllers/currency.controller.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const currencyRouter = express.Router();

//! Get Currency Setting (private)
currencyRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getCurrencies);

//! Get Currency Setting By Branch (private)
currencyRouter.get("/get/:branch", isLoggedIn, tenantResolver, getCurrenciesByBranch);

//! Edit Currency Setting (private)
currencyRouter.put("/update", isLoggedIn, tenantResolver, checkUserType, editCurrency);

//! Add Currency Setting (private)
currencyRouter.post("/create", isLoggedIn, tenantResolver, checkUserType, addCurrency);

//! Delete Currency Setting (private)
currencyRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteCurrency);

//! Add Currency Setting By Excel (private)
currencyRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addCurrenciesByExcel
);
