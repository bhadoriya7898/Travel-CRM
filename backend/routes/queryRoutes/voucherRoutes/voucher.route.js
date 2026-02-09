import { Router } from "express";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../../middlewares/tenantResolver.js";
import {
  createVoucher,
  editVoucher,
} from "../../../controllers/queryControllers/voucherControllers/voucher.controller.js";

export const voucherRouter = Router();

voucherRouter.post("/voucher/create", isLoggedIn, tenantResolver, createVoucher);

voucherRouter.post("/voucher/update", isLoggedIn, tenantResolver, editVoucher);
