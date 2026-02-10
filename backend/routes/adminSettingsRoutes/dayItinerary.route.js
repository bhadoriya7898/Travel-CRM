import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addItinerariesByExcel,
  addItinerary,
  deleteDayItinerary,
  editItinerary,
  getItinerary,
  getItineraryByBranch,
} from "../../controllers/adminSettingsControllers/dayItinerary.controller.js";
import { upload } from "../../config/multer.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const dayItineraryRouter = express.Router();

//! Get Itineraries (private)
dayItineraryRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getItinerary);

//! Get Itineraries By Branch (private)
dayItineraryRouter.get("/get/:branch", isLoggedIn, tenantResolver, getItineraryByBranch);

//! Add Itineraries (private)
dayItineraryRouter.post(
  "/create",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  addItinerary
);

//! Add Itineraries By Excel (private)
dayItineraryRouter.post(
  "/create/excel/:branchId/:supplierId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addItinerariesByExcel
);

//! Edit Itineraries (private)
dayItineraryRouter.put(
  "/update",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  editItinerary
);

//! Delete Itinerary (private)
dayItineraryRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteDayItinerary);
