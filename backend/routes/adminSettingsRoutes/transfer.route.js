import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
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
transferRouter.get("/get", isLoggedIn, checkUserType, getTransfers);

//! Get Transfers By Branch (private)
transferRouter.get("/get/:branch", isLoggedIn, getTransfersByBranch);

//! Get Transfers By Branch (private)
transferRouter.get("/get/branch/date", isLoggedIn, getTransfersByBranchAndDate);

//! Add Transfers (private)
transferRouter.post(
  "/create",
  isLoggedIn,
  checkUserType,
  upload.single("image"),
  addTransfer
);

//! Add Transfers By Excel (private)
transferRouter.post(
  "/create/excel/:branchId/:supplierId",
  isLoggedIn,
  checkUserType,
  uploadExcel.single("excel"),
  addTransfersByExcel
);

//! Edit Transfers (private)
transferRouter.put(
  "/update",
  isLoggedIn,
  checkUserType,
  upload.single("image"),
  editTransfer
);

//! Update Transfers (private)
transferRouter.put(
  "/update/:transferId",
  isLoggedIn,
  checkUserType,
  updateTransferPrice
);

//! Delete Transfers (private)
transferRouter.delete("/delete", isLoggedIn, isAdmin, deleteTransfer);
