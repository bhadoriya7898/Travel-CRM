import { Router } from "express";
import {
  createSchedulePayment,
  deletePayment,
  updatePayment,
} from "../../../controllers/queryControllers/billingsControllers/billings.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { upload } from "../../../config/multer.js";

export const billingRouter = Router();

//! Create Schedule Payment (private) :
billingRouter.post(
  "/create/schedule-payment",
  isLoggedIn,
  createSchedulePayment
);

//! Delete Payments (private) :
billingRouter.post("/delete/schedule-payment", isLoggedIn, deletePayment);

//! Update Payments (private) :
billingRouter.post(
  "/update/schedule-payment",
  isLoggedIn,
  upload.single("image"),
  updatePayment
);
