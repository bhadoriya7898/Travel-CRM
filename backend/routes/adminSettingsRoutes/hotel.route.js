import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  addHotel,
  addHotelsByExcel,
  deleteHotel,
  editHotel,
  getHotels,
  updateHotelPrice,
  getHotelsByBranch,
  getHotelsByBranchAndDate,
} from "../../controllers/adminSettingsControllers/hotel.controller.js";
import { upload } from "../../config/multer.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const hotelRouter = express.Router();

//! Get Hotels (private)
hotelRouter.get("/get", isLoggedIn, tenantResolver, checkUserType, getHotels);

//! Get Hotels By branch (private)
hotelRouter.get("/get/:branch", isLoggedIn, tenantResolver, getHotelsByBranch);

//! Get Hotels By branch & Date (private)
hotelRouter.get("/get/branch/date", isLoggedIn, tenantResolver, getHotelsByBranchAndDate);

//! Add Hotels By Excel(private)
hotelRouter.post(
  "/create/excel/:branchId/:supplierId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  uploadExcel.single("excel"),
  addHotelsByExcel
);

//! Add Hotels (private)
hotelRouter.post(
  "/create",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  addHotel
);

//! Edit Hotels (private)
hotelRouter.put(
  "/update",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  upload.single("image"),
  editHotel
);

//! Update Prices (private)
hotelRouter.put(
  "/update/:hotelId",
  isLoggedIn,
  tenantResolver,
  checkUserType,
  updateHotelPrice
);

//! Delete Prices (private)
hotelRouter.delete("/delete", isLoggedIn, tenantResolver, isAdmin, deleteHotel);
