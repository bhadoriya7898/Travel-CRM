import asyncHandler from "express-async-handler";
import { organisationSettingsSchema } from "../../models/OrganisationSettings/organisationSettings.js";
import { branchSchema } from "../../models/Branch/branch.js";

export const updateOrganisationSettings = asyncHandler(async (req, res) => {
  const { _id, branch } = req.body;

  if (!_id) {
    throw new Error("Id is required !");
  }

  if (
    req.userAuth?.userType === "manager" &&
    req.userAuth?.branch.toString() !== branch.toString()
  ) {
    throw new Error("Manager cannot update organisation of different branch");
  }

  const OrganisationSetting = await req.getTenantModel(
    "OrganisationSetting",
    organisationSettingsSchema
  );

  const organisationsetting = await OrganisationSetting.findByIdAndUpdate(
    _id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );
  res.status(201).json({
    success: true,
    message: "Organisation settings updated successfully !",
    updatedOrganisationSetting: organisationsetting,
  });
});

export const getOrganisationSettings = asyncHandler(async (req, res) => {
  const OrganisationSetting = await req.getTenantModel(
    "OrganisationSetting",
    organisationSettingsSchema
  );
  const Branch = await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const allSettings = await OrganisationSetting.find().populate({
      path: "branch",
      model: Branch,
    });
    res.json({
      success: true,
      message: "All organisations settings",
      organisationSettings: allSettings,
    });
  } else {
    const branchId = req.userAuth?.branch;
    if (!branchId) {
      throw new Error("Branch not found !");
    }
    const organisationSettings = await OrganisationSetting.findOne({
      branch: branchId,
    }).populate({
      path: "branch",
      model: Branch,
    });
    res.json({
      success: true,
      message: "Organisations setting fetched.",
      organisationSettings: [organisationSettings],
    });
  }
});
