import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  addSupplier,
  addSuppliersByExcel,
  deleteSupplier,
  editSupplier,
  getSuppliers,
  getSuppliersByBranch,
} from "../../controllers/adminSettingsControllers/supplier.controller.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const supplierRouter = express.Router();

//! Get Suppliers (private)
supplierRouter.get("/get", isLoggedIn, checkUserType, getSuppliers);

//! Get Suppliers By Branch (private)
supplierRouter.get("/get/:branch", isLoggedIn, getSuppliersByBranch);

//! Add Suppliers (private)
supplierRouter.post("/create", isLoggedIn, checkUserType, addSupplier);

//! Add Suppliers by Excel (private)
supplierRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  checkUserType,
  uploadExcel.single("excel"),
  addSuppliersByExcel
);

//! Edit Suppliers (private)
supplierRouter.put("/update", isLoggedIn, checkUserType, editSupplier);

//! Delete Suppliers (private)
supplierRouter.delete("/delete", isLoggedIn, isAdmin, deleteSupplier);
