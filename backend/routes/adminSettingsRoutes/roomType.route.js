import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  addRoomType,
  addRoomTypesByExcel,
  deleteRoomType,
  editRoomType,
  getRoomTypes,
  getRoomTypesByBranch,
} from "../../controllers/adminSettingsControllers/roomType.controller.js";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { isAdmin } from "../../middlewares/isAdmin.js";

export const roomTypesRouter = express.Router();

//! Get RoomTypes (private)
roomTypesRouter.get("/get", isLoggedIn, checkUserType, getRoomTypes);

//! Add RoomTypes (private)
roomTypesRouter.post("/create", isLoggedIn, checkUserType, addRoomType);

//! Get RoomTypes By Branch (private)
roomTypesRouter.get("/get/:branch", isLoggedIn, getRoomTypesByBranch);

//! Add RoomTypes By Excel (private)
roomTypesRouter.post(
  "/create/excel/:branchId",
  isLoggedIn,
  checkUserType,
  uploadExcel.single("excel"),
  addRoomTypesByExcel
);

//! Edit RoomTypes (private)
roomTypesRouter.put("/update", isLoggedIn, checkUserType, editRoomType);

//! Edit RoomTypes (private)
roomTypesRouter.delete("/delete", isLoggedIn, isAdmin, deleteRoomType);
