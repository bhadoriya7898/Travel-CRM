import asyncHandler from "express-async-handler";
import { paymentLinkSchema } from "../../../models/PaymentLink/paymentLink.js";
import { querySchema } from "../../../models/Query/query.js";
import { getImagePath } from "../../../utils/getImagePath.js";
import { billingValidate } from "../../../validators/query.validate.js";
import { recomputeQueryStatusOnPayments } from "../../../services/query/query/query.service.js";

export const updatePayment = asyncHandler(async (req, res) => {
  const { _id, billingId, ...billingUpdates } = req.body;

  if (!_id || !billingId) {
    throw new Error("Query ID and Billing ID are required!");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found!");
  }

  const billingFound = query.billings.find(
    (bill) => bill._id.toString() === billingId
  );

  if (!billingFound) {
    throw new Error("Billing not found!");
  }

  let receipt = billingFound.receipt;
  if (req.file) {
    receipt = getImagePath(req.file.filename);
  }

  query.billings = query.billings.map((bill) =>
    bill._id.toString() === billingId
      ? { ...bill, ...billingUpdates, receipt }
      : bill
  );

  await recomputeQueryStatusOnPayments(query);

  query.markModified("billings");

  await query.save();

  res.status(200).json({
    success: true,
    message: "Payment updated successfully!",
    billings: query.billings,
  });
});

export const deletePayment = asyncHandler(async (req, res) => {
  const { _id, billingId } = req.body;
  if (!_id || !billingId) {
    throw new Error("Query id and billing id is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);
  const PaymentLink = await req.getTenantModel("PaymentLink", paymentLinkSchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  const billingFound = query.billings.find(
    (bill) => bill._id.toString() === billingId
  );
  if (!billingFound) {
    throw new Error("Billing not found !");
  }
  await PaymentLink.findByIdAndDelete(billingFound.paymentLink);
  query.billings = query.billings.map((bill) =>
    bill._id.toString() === billingId
      ? {
          ...bill,
          paymentId: null,
          transactionId: null,
          type: null,
          paymentDate: null,
          status: null,
          convenienceFees: 0,
          receipt: null,
          remark: null,
          paymentLink: null,
        }
      : bill
  );
  await query.save();
  res
    .status(201)
    .json({ success: true, message: "Payment deleted successfully !" });
});

export const createSchedulePayment = asyncHandler(async (req, res) => {
  const { _id, ...billingData } = req.body;

  if (!_id) {
    throw new Error("Query ID is required!");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found!");
  }

  const result = billingValidate.safeParse(billingData);
  if (!result.success) {
    const err = result.error.issues;
    throw new Error(zodError("Billing validation failed!", err));
  }

  query.billings.push(result.data);

  await recomputeQueryStatusOnPayments(query);

  query.markModified("billings");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Payment scheduled successfully!",
    billing: query.billings[query.billings.length - 1],
  });
});
