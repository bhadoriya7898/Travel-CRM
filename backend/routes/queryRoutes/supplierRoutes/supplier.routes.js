import { Router } from "express";
import {
  sendMailToSupplier,
  updateSupplierPayment,
} from "../../../controllers/queryControllers/supplierControllers/supplier.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { upload } from "../../../config/multer.js";

export const querySupplierRouter = Router();

//! Send Mail To Supplier (private) :
querySupplierRouter.post("/send/mail/supplier", isLoggedIn, sendMailToSupplier);

//! UPDATE SUPPLIER PAYMENT (private) :
querySupplierRouter.post(
  "/supplier-payments/update",
  isLoggedIn,
  upload.single("paymentProof"),
  updateSupplierPayment
);
