import asyncHandler from "express-async-handler";
import { Query } from "../../models/Query/query.js";
// import { razor } from "../../config/razorpay.js";
import { PaymentLink } from "../../models/PaymentLink/paymentLink.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
import { emailHtml, sendEmail } from "../../utils/sendEmail.js";
import { generatePaymentReceiptBuffer } from "../../services/receiptGenerate.service.js";
import { getRazorClientByBranch } from "../../services/razorpay/razorpay.service.js";
import { PAYMENT_LINK_EMAIL_BODY } from "../../constants/emailTemplate.constant.js";

const generatePaymentLink = asyncHandler(async (query, billing) => {
  try {
    const razor = await getRazorClientByBranch(query.branch);
    const link = await razor.paymentLink.create({
      amount: billing.amount * 100,
      currency: "INR",
      description: "Amount to pay for the tour.",
      customer: {
        name: `${query.firstName} ${query.lastName}`,
        email: query.email,
      },
      notify: {
        sms: false,
        email: false,
      },
      reminder_enable: true,
    });
    return link;
  } catch (error) {
    throw new Error(error.error.description);
  }
});

export const createPaymentLink = asyncHandler(async (req, res) => {
  const { _id, billingId, to, cc } = req.body;
  if (!_id || !billingId || !to) {
    throw new Error("Queryid,Billingid and to is required !");
  }
  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  const billing = query.billings.find(
    (bill) => bill._id.toString() === billingId
  );
  if (!billing) {
    throw new Error("Billing not found !");
  }
  const paymentLink = await generatePaymentLink(query, billing);

  const savedPaymentLink = await PaymentLink.create({
    query: query._id,
    razorpayPaymentLinkId: paymentLink.id,
    linkUrl: paymentLink.short_url,
    amount: billing.amount,
    currency: "INR",
    email: query.email,
    phone: query.mobile,
    status: paymentLink.status || "created",
  });

  billing.paymentLink = savedPaymentLink._id;
  await query.save();

  const html = await emailHtml({
    body: PAYMENT_LINK_EMAIL_BODY(savedPaymentLink.linkUrl),
    type: "payment_link_billings_email",
    branch: query.branch,
  });
  const message = {
    to,
    cc: cc ? (cc.includes(",") ? cc.split(",") : [cc]) : [],
    subject: "Payment for confirming your tour",
    html,
  };

  await sendEmail(message, req.userAuth._id, req);
  res.status(201).json({
    success: true,
    message: "Payment link generated successfully !",
    paymentLink,
  });
});

export const verifyRazorpaySignature = asyncHandler(async (payload) => {
  return validatePaymentVerification(
    {
      payment_link_id: payload.razorpay_payment_link_id,
      payment_id: payload.razorpay_payment_id,
      payment_link_reference_id: payload.razorpay_payment_link_reference_id,
      payment_link_status: payload.razorpay_payment_status,
    },
    payload.signature,
    process.env.RAZORPAY_WEBHOOK_SECRET
  );
});

export const generateReceipt = asyncHandler(async (req, res) => {
  const { queryId, billingId } = req.query;
  if (!queryId || !billingId) {
    throw new Error("Queryid and billingid is required !");
  }
  const query = await Query.findById(queryId).populate({
    path: "billings",
    populate: {
      path: "paymentLink",
      model: "PaymentLink",
    },
  });
  if (!query) {
    throw new Error("Query not found !");
  }
  const billingRecord = query.billings.id(billingId);
  if (!billingRecord) {
    throw new Error("Billing record not found !");
  }

  const {
    transactionId,
    amount,
    paymentDate,
    paymentLink: { currency },
  } = billingRecord;
  const pdfBuffer = await generatePaymentReceiptBuffer({
    amount,
    clientName: `${query.firstName} ${query.lastName}`,
    currency,
    email: query.email,
    paymentDate: new Date(paymentDate).toLocaleString("en-US"),
    phone: query.mobile,
    queryId: query._id,
    transactionId,
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=receipt_${queryId}_${billingId}.pdf`,
    "Content-Length": pdfBuffer.length,
  });

  res.send(pdfBuffer);
});
