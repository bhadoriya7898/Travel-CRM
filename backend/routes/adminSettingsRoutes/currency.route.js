import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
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
currencyRouter.get("/get", isLoggedIn, checkUserType, getCurrencies);

//! Get Currency Setting By Branch (private)
currencyRouter.get("/get/:branch", isLoggedIn, getCurrenciesByBranch);

//! Edit Currency Setting (private)
currencyRouter.put("/update", isLoggedIn, checkUserType, editCurrency);

//! Add Currency Setting (private)
currencyRouter.post("/create", isLoggedIn, checkUserType, addCurrency);

//! Delete Currency Setting (private)
currencyRouter.delete("/delete", isLoggedIn, isAdmin, deleteCurrency);

//! Add Currency Setting By Excel (private)
currencyRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  checkUserType,
  uploadExcel.single("excel"),
  addCurrenciesByExcel
);
