import asyncHandler from "express-async-handler";
import { User, userSchema } from "../../models/User/user.js";
import {
  SalesTarget,
  salesTargetSchema,
} from "../../models/SalesTarget/salesTarget.js";
import { MONTHS } from "../../utils/utils.js";

export const setTarget = asyncHandler(async (req, res) => {
  const SalesTarget = await req.getTenantModel(
    "SalesTarget",
    salesTargetSchema
  );
  const User = await req.getTenantModel("User", userSchema);

  const { year, user: userId } = req.body;

  if (!year || !userId) {
    throw new Error("Missing required fields: year or user!");
  }

  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found!");
  }

  const records = MONTHS.map((month) => {
    const targetAmount = Number(req.body[`targetAmount-${month}`]) || 0;
    const incentive = Number(req.body[`incentive-${month}`]) || 0;
    return { month, targetAmount, incentive };
  });

  let salesTarget = await SalesTarget.findOne({ year, user: user._id });

  if (!salesTarget) {
    salesTarget = await SalesTarget.create({
      year,
      user: user._id,
      record: records,
    });
  } else {
    for (const newRec of records) {
      const idx = salesTarget.record.findIndex((r) => r.month === newRec.month);
      if (idx !== -1) {
        salesTarget.record[idx] = newRec;
      } else {
        salesTarget.record.push(newRec);
      }
    }
    await salesTarget.save();
  }

  res.status(201).json({
    success: true,
    message: "All monthly targets saved successfully!",
    salesTarget,
  });
});

export const getTarget = asyncHandler(async (req, res) => {
  const SalesTarget = await req.getTenantModel(
    "SalesTarget",
    salesTargetSchema
  );
  const User = await req.getTenantModel("User", userSchema);

  const { year, user } = req.query;
  if (!year || !user) throw new Error("Year and user is required !");
  const userFound = await User.findById(user);
  if (!userFound) throw new Error("User not found !");
  const salesTarget = await SalesTarget.findOne({ year, user });
  res.status(200).json({
    success: true,
    message: "Sales target found !",
    salesTarget: salesTarget,
    userFound,
  });
});
