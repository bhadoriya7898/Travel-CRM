import asyncHandler from "express-async-handler";
import { voucherValidate } from "../../../validators/query.validate.js";
import { querySchema } from "../../../models/Query/query.js";
import { zodError } from "../../../utils/zodError.js";

export const createVoucher = asyncHandler(async (req, res) => {
  const { _id } = req.body;
  if (!_id) {
    throw new Error("Query id is required !");
  }
  const result = voucherValidate.safeParse(req.body);
  if (!result.success) {
    const err = result.error.issues;
    throw new Error(zodError("Voucher validation failed !", err));
  }
  const voucherData = result.data;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  const existingVouchers = query.vouchers || [];
  const lastVoucher = existingVouchers.length
    ? existingVouchers.reduce((max, v) => (v.count > max.count ? v : max))
    : null;

  const newCount = lastVoucher ? lastVoucher.count + 1 : 100000;

  voucherData.count = newCount;
  query.vouchers.push(voucherData);

  await query.save();
  res
    .status(201)
    .json({ success: true, message: "Voucher created successfully", query });
});

export const editVoucher = asyncHandler(async (req, res) => {
  const { _id, voucherId, ...data } = req.body;
  if (!_id || !voucherId) {
    throw new Error("Query id and voucher id is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  query.vouchers = query.vouchers.map((voucher) =>
    voucher._id.toString() === voucherId ? { ...voucher, ...data } : voucher
  );
  await query.save();
  res
    .status(201)
    .json({ success: true, message: "Voucher edited successfully !", query });
});

