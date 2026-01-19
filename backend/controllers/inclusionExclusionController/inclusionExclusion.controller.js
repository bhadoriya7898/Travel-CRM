import asyncHandler from "express-async-handler";
import { InclusionExclusion } from "../../models/inclusionExclusion/inclusionExclusion.js";

export const getInclusionExclusions = asyncHandler(async (req, res) => {
  if (req?.userAuth?.userType === "admin") {
    const inclusionExclusions = await InclusionExclusion.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All inclusions/exclusions fetched !",
      inclusionExclusions,
    });
  } else {
    const branchId = req?.userAuth?.branch;

    const inclusionExclusions = await InclusionExclusion.findOne({
      branch: branchId,
    }).populate({
      path: "branch",
      model: "Branch",
    });

    if (!inclusionExclusions) {
      throw new Error("No inclusion/exclusion found !");
    }
    res.json({
      success: true,
      message: "Default settings fetched !",
      inclusionExclusions: [inclusionExclusions],
    });
  }
});

export const getInclusionExclusionsByBranch = asyncHandler(async (req, res) => {
  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const inclusionExclusion = await InclusionExclusion.find({ branch });
  res.json({
    success: true,
    message: "Inclusion & Exclusion fetched successfully !",
    inclusionExclusion,
  });
});

export const updateInclusionExclusion = asyncHandler(async (req, res) => {
  const { branch } = req.body;
  let updatedDoc = undefined;
  updatedDoc = await InclusionExclusion.findOneAndUpdate({ branch }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!updatedDoc) {
    updatedDoc = await InclusionExclusion.create(req.body);
  }
  res.status(201).json({
    success: true,
    message: "Inclusion Exclusion updated successfully !",
    updatedInclusionExclusion: updatedDoc,
  });
});
