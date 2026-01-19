import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  addLeadSource,
  addLeadSourcesByExcel,
  editLeadSource,
  getLeadSource,
  getLeadSourceByBranch,
} from "../../controllers/adminSettingsControllers/leadSource.controller.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";
import { deleteHotel } from "../../controllers/adminSettingsControllers/hotel.controller.js";

export const leadSourceRouter = express.Router();

//! Get Lead Sources (private)
leadSourceRouter.get("/get", isLoggedIn, getLeadSource);

//! Get Lead Sources By Branch (private)
leadSourceRouter.get("/get/:branchId", isLoggedIn, getLeadSourceByBranch);

//! Add Lead Sources (private)
leadSourceRouter.post("/create", isLoggedIn, addLeadSource);

//! Add Lead Sources By Excel (private)
leadSourceRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  checkUserType,
  uploadExcel.single("excel"),
  addLeadSourcesByExcel
);

//! Edit Lead Sources (private)
leadSourceRouter.put("/update", isLoggedIn, checkUserType, editLeadSource);

//! Delete Lead Source (private)
leadSourceRouter.delete("/delete", isLoggedIn, isAdmin, deleteHotel);
