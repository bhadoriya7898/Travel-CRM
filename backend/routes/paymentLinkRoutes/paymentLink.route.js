import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  createPaymentLink,
  generateReceipt,
} from "../../controllers/paymentLinksController/paymentLinks.controller.js";

export const paymentLinkRouter = Router();

paymentLinkRouter.post("/create", isLoggedIn, createPaymentLink);
paymentLinkRouter.get("/get/receipt", isLoggedIn, generateReceipt);
