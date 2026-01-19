import { Router } from "express";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import {
  createVoucher,
  editVoucher,
} from "../../../controllers/queryControllers/voucherControllers/voucher.controller.js";

export const voucherRouter = Router();

voucherRouter.post("/voucher/create", isLoggedIn, createVoucher);

voucherRouter.post("/voucher/update", isLoggedIn, editVoucher);
