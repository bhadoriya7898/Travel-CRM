import { Router } from "express";
import {
  sendMailToSupplier,
  updateSupplierPayment,
} from "../../../controllers/queryControllers/supplierControllers/supplier.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../../middlewares/tenantResolver.js";
import { upload } from "../../../config/multer.js";

export const querySupplierRouter = Router();

//! Send Mail To Supplier (private) :
querySupplierRouter.post(
  "/send/mail/supplier",
  isLoggedIn,
  tenantResolver,
  sendMailToSupplier
);

//! UPDATE SUPPLIER PAYMENT (private) :
querySupplierRouter.post(
  "/supplier-payments/update",
  isLoggedIn,
  tenantResolver,
  upload.single("paymentProof"),
  updateSupplierPayment
);
