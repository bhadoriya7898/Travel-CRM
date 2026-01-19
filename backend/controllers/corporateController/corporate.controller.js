import asyncHandler from "express-async-handler";
import { Corporate } from "../../models/Corporate/corporate.js";
import { getClientDetails } from "../../services/clientDetails.service.js";

export const getCorporates = asyncHandler(async (req, res) => {
  if (req?.userAuth?.userType === "admin") {
    const corporates = await Corporate.find()
      .populate({
        path: "user",
        model: "User",
        select: "_id role firstName lastName branch",
        populate: {
          path: "role",
          model: "Role",
        },
      })
      .populate({
        path: "user",
        model: "User",
        select: "_id role firstName lastName branch",
        populate: {
          path: "branch",
          model: "Branch",
        },
      });
    res.json({
      success: true,
      message: "Corporates fetched successfully !",
      corporates,
    });
  } else {
    const allowedRoleIds = req.allowedRoles.map((role) => role._id.toString());
    const branch = req.userAuth.branch;
    const currentUserId = req.userAuth._id;

    const corporates = await Corporate.find({
      branch,
      $or: [{ user: currentUserId }, { "user.role": { $in: allowedRoleIds } }],
    })
      .populate({
        path: "user",
        match: { role: { $in: allowedRoleIds } },
        select: "_id role firstName lastName branch",
      })
      .exec();

    res.json({
      success: true,
      message: "Corporates fetched successfully !",
      corporates,
    });
  }
});

export const getCorporateById = asyncHandler(async (req, res) => {
  const { corporateId } = req.params;
  const corporate = await Corporate.findById(corporateId);
  if (!corporate) {
    throw new Error("Corporate not found !");
  }
  const corporateDetails = await getClientDetails(corporateId);
  res.json({
    success: true,
    message: "Corporate fetched successfully !",
    corporate,
    corporateDetails,
  });
});
