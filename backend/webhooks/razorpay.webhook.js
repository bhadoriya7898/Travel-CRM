import crypto from "crypto";
import { PaymentLink } from "../models/PaymentLink/paymentLink.js";
import { Query } from "../models/Query/query.js";
import asyncHandler from "express-async-handler";
import { ApiToken } from "../models/ApiToken/apiToken.js";
import { updateSalesTargetOnConfirmed } from "../services/salesTarget.service.js";
import {
  generatePaymentReceiptBuffer,
  sendReceiptByEmail,
} from "../services/receiptGenerate.service.js";
import { sendEmail } from "../utils/sendEmail.js";

export const razorpayWebhookHandler = asyncHandler(async (req, res) => {
  try {
    console.log("WEBHOOK called !");
    const body = req.body.toString("utf-8");
    const webhookPayload = JSON.parse(body);
    const event = webhookPayload.event;
    const paymentLinkPayload = webhookPayload.payload.payment_link.entity;
    const paymentLink = await PaymentLink.findOne({
      razorpayPaymentLinkId: paymentLinkPayload.id,
    });
    if (!paymentLink) {
      return res.status(404).json({ message: "Payment Link not found" });
    }
    const queryDoc = await Query.findById(paymentLink.query);
    if (!queryDoc) {
      return res.status(404).json({ message: "Query not found" });
    }
    const proposalFound = queryDoc.proposals.find(({ confirmed }) => confirmed);
    const apiToken = await ApiToken.findOne({
      branch: queryDoc.branch,
      name: "payment-gateway",
    });
    const secret = apiToken.tokens.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) {
      return res.status(404).json({ message: "Webhook Secret not found !" });
    }
    const razorpaySignature = req.headers["x-razorpay-signature"];

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    if (razorpaySignature !== expectedSignature) {
      return res
        .status(400)
        .json({ message: "Signature mismatch. Webhook not verified." });
    }

    const billingRecord = queryDoc.billings.find(
      (bill) =>
        bill.paymentLink &&
        bill.paymentLink.toString() === paymentLink._id.toString()
    );
    if (!billingRecord) {
      return res
        .status(404)
        .json({ message: "Billing record not found for this payment link" });
    }
    switch (event) {
      case "payment_link.paid":
        paymentLink.status = "paid";
        paymentLink.paidAt = new Date();
        billingRecord.status = "paid";
        billingRecord.paymentId = paymentLinkPayload.order_id;
        billingRecord.transactionId = paymentLinkPayload.id;
        billingRecord.paymentDate = new Date().toISOString();
        if (
          paymentLink.amount >= proposalFound.itinerary.priceDetails.finalPrice
        ) {
          queryDoc.status = "confirmed";
          const assignUsers = queryDoc.assignTo;
          const allUserIds = Array.from(
            new Set([...assignUsers, queryDoc.user])
          );
          await updateSalesTargetOnConfirmed(allUserIds, queryDoc);
        }
        sendReceiptByEmail(paymentLinkPayload, paymentLink, queryDoc, req);
        break;

      case "payment_link.failed":
        paymentLink.status = "failed";
        billingRecord.status = "failed";
        billingRecord.remark = "Payment failed";
        break;

      case "payment_link.expired":
        paymentLink.status = "expired";

        billingRecord.status = "expired";
        billingRecord.remark = "Payment link expired";
        break;
    }
    await paymentLink.save();
    await queryDoc.save();
    res.status(200).json({ status: "Webhook processed successfully" });
  } catch (error) {
    console.error("Webhook processing error:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error processing webhook" });
  }
});
