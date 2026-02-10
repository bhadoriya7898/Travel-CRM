import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addTransfer,
  addTransfersByExcel,
  deleteTransfer,
  editTransfer,
  getTransfers,
  getTransfersByBranch,
  getTransfersByBranchAndDate,
  updateTransferPrice,
} from "../../controllers/adminSettingsControllers/transfer.controller.js";
import { upload } from "../../config/multer.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const transferRouter = express.Router();

//! Get Transfers (private)
transferRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getTransfers);

//! Get Transfers By Branch (private)
transferRouter.get("/get/:branch", isLoggedIn, tenantResolver, getTransfersByBranch);

//! Get Transfers By Branch (private)
transferRouter.get("/get/branch/date", isLoggedIn, tenantResolver, getTransfersByBranchAndDate);

//! Add Transfers (private)
transferRouter.post(
  "/create",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  addTransfer
);

//! Add Transfers By Excel (private)
transferRouter.post(
  "/create/excel/:branchId/:supplierId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addTransfersByExcel
);

//! Edit Transfers (private)
transferRouter.put(
  "/update",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  editTransfer
);

//! Update Transfers (private)
transferRouter.put(
  "/update/:transferId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  updateTransferPrice
);

//! Delete Transfers (private)
transferRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteTransfer);
