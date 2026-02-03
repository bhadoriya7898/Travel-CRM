import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addDestination,
  addDestinationsByExcel,
  deleteDestination,
  editDestination,
  getDestinations,
  getDestinationsByBranch,
} from "../../controllers/adminSettingsControllers/destination.controller.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const destinationRouter = express.Router();

//! Get Destinations (private)
destinationRouter.get("/get", isLoggedIn, tenantResolver, getDestinations);

//! Get Destinations By Branch (private)
destinationRouter.get("/get/:branch", isLoggedIn, tenantResolver, getDestinationsByBranch);

//! Add Destinations (private)
destinationRouter.post("/create", isLoggedIn, tenantResolver, checkUserType, addDestination);

//! Add Destinations By Excel (private)
destinationRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addDestinationsByExcel
);

//! Edit Destinations (private)
destinationRouter.put("/update", isLoggedIn, tenantResolver, checkUserType, editDestination);

//! Delete Destinations (private)
destinationRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteDestination);
