import asyncHandler from "express-async-handler";
import { DefaultSetting } from "../../models/DefaultSettings/defaultSettings.js";
import { getImagePath } from "../../utils/getImagePath.js";

export const getDefaultSettings = asyncHandler(async (req, res) => {
  if (req?.userAuth?.userType === "admin") {
    const defaultSettings = await DefaultSetting.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All default settings fetched !",
      defaultSettings,
    });
  } else {
    const branchId = req?.userAuth?.branch;

    const defaultSettings = await DefaultSetting.findOne({
      branch: branchId,
    }).populate({
      path: "branch",
      model: "Branch",
    });

    if (!defaultSettings) {
      throw new Error("No default settings found !");
    }
    res.json({
      success: true,
      message: "Default settings fetched !",
      defaultSettings: [defaultSettings],
    });
  }
});

export const getDefaultSettingsByBranch = asyncHandler(async (req, res) => {
  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const defaultSettings = await DefaultSetting.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Default settings fetched !",
    defaultSettings,
  });
});

export const updateDefaultSettings = asyncHandler(async (req, res) => {
  const { branch } = req.body;
  let updatedDoc = undefined;
  const doc = await DefaultSetting.findOne({ branch });
  let imageUrl = doc?.itineraryLogo;
  if (req.file) {
    imageUrl = getImagePath(req.file.filename);
  }
  updatedDoc = await DefaultSetting.findOneAndUpdate(
    { branch },
    { ...req.body, itineraryLogo: imageUrl },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedDoc) {
    updatedDoc = await DefaultSetting.create({
      ...req.body,
      itineraryLogo: imageUrl,
    });
  }

  res.status(201).json({
    success: true,
    message: "Default settings updated successfully !",
    updatedDefaultSetting: updatedDoc,
  });
});
