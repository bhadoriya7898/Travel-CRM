import { Router } from "express";
import {
  createSchedulePayment,
  deletePayment,
  updatePayment,
} from "../../../controllers/queryControllers/billingsControllers/billings.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../../middlewares/tenantResolver.js";
import { upload } from "../../../config/multer.js";

export const billingRouter = Router();

//! Create Schedule Payment (private) :
billingRouter.post(
  "/create/schedule-payment",
  isLoggedIn,
  tenantResolver,
  createSchedulePayment
);

//! Delete Payments (private) :
billingRouter.post(
  "/delete/schedule-payment",
  isLoggedIn,
  tenantResolver,
  deletePayment
);

//! Update Payments (private) :
billingRouter.post(
  "/update/schedule-payment",
  isLoggedIn,
  tenantResolver,
  upload.single("image"),
  updatePayment
);

