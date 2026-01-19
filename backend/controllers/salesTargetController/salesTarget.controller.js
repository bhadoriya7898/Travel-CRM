import asyncHandler from "express-async-handler";
import { User } from "../../models/User/user.js";
import { SalesTarget } from "../../models/SalesTarget/salesTarget.js";
import { MONTHS } from "../../utils/utils.js";

// export const setTarget = asyncHandler(async (req, res) => {
//   const { year, month, targetAmount, user: userId, incentive } = req.body;
//   if (
//     !year ||
//     !month ||
//     !targetAmount ||
//     isNaN(targetAmount) ||
//     !userId ||
//     !incentive
//   ) {
//     throw new Error("Missing required fields !");
//   }
//   if (!MONTHS.includes(month)) {
//     throw new Error(`Invalid month ${month}`);
//   }
//   const user = await User.findById(userId);
//   if (!user) {
//     throw new Error("User not found to set target for !");
//   }
//   let salesTarget = await SalesTarget.findOne({ year, user: user._id });
//   if (!salesTarget) {
//     salesTarget = await SalesTarget.create({
//       year,
//       user: user._id,
//       record: [{ month, targetAmount, incentive }],
//     });
//   } else {
//     const recordFound = salesTarget.record.find((rec) => rec.month === month);
//     if (recordFound) {
//       salesTarget.record = salesTarget.record.map((rec) =>
//         rec.month === month
//           ? { ...rec, targetAmount, incentive: incentive || rec.incentive }
//           : rec
//       );
//     } else {
//       salesTarget.record.push({ month, targetAmount, incentive });
//     }
//   }
//   await salesTarget.save();
//   res.status(201).json({
//     success: true,
//     message: "Target saved successfully !",
//     salesTarget,
//   });
// });

export const setTarget = asyncHandler(async (req, res) => {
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
