import asyncHandler from "express-async-handler";
// import { Branch } from "../../models/Branch/branch.js";
// import { Role } from "../../models/Role/role.js";
// import { OrganisationSetting } from "../../models/OrganisationSettings/organisationSettings.js";
// import { DefaultSetting } from "../../models/DefaultSettings/defaultSettings.js";
// import { InclusionExclusion } from "../../models/inclusionExclusion/inclusionExclusion.js";
// import { WeatherSetting } from "../../models/AdminSettings/weatherSetting.js";
// import { AdditionalFeature } from "../../models/AdminSettings/additionalFeatures.js";

import { branchSchema } from "../../models/Branch/branch.js";
import { roleSchema } from "../../models/Role/role.js";
import { organisationSettingsSchema as organisationSettingSchema } from "../../models/OrganisationSettings/organisationSettings.js";
import { defaultSettingsSchema as defaultSettingSchema } from "../../models/DefaultSettings/defaultSettings.js";
import { inclusionExclusionSchema } from "../../models/inclusionExclusion/inclusionExclusion.js";
import { weatherSettingSchema } from "../../models/AdminSettings/weatherSetting.js";
import { additionalFeaturesSchema as additionalFeatureSchema } from "../../models/AdminSettings/additionalFeatures.js";

import { Company } from "../../models/Company/company.js";

export const createBranch = asyncHandler(async (req, res) => {
  const { name, destination, status } = req.body;
  
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const OrganisationSetting = await req.getTenantModel("OrganisationSetting", organisationSettingSchema);
  const DefaultSetting = await req.getTenantModel("DefaultSetting", defaultSettingSchema);
  const InclusionExclusion = await req.getTenantModel("InclusionExclusion", inclusionExclusionSchema);
  const WeatherSetting = await req.getTenantModel("WeatherSetting", weatherSettingSchema);
  const AdditionalFeature = await req.getTenantModel("AdditionalFeature", additionalFeatureSchema);

  // Check Branch Limit
  if (req.userAuth && req.userAuth.company) {
    const company = await Company.findById(req.userAuth.company);
    if (company) {
      const currentBranchCount = await Branch.countDocuments();
      if (currentBranchCount >= company.branch) {
        throw new Error(
          `Branch creation limit reached. Your plan allows only ${company.branch} branches.`
        );
      }
    }
  }

  if (!name || !destination) {
    throw new Error("Name and Destination is required !");
  }

  const branch = await Branch.create({
    name,
    destination,
    status,
  });

  if (!branch) {
    throw new Error("Failed to create branch !");
  }

  let adminRole = await Role.findOne({ name: "Admin" });

  if (!adminRole) {
    adminRole = await Role.create({
      name: "Admin",
      status: "active",
      // No parent for Admin
    });
  }

  //! Create Roles :
  const manager = await Role.create({
    name: "Manager",
    branch: branch._id,
    status: "active",
    parent: adminRole._id,
  });

  if (!manager) {
    throw new Error(
      "Failed to create manager role. Please go to roles settings"
    );
  }
  //! Create Sales,Operations,Accountant role children of Manager
  const sales = await Role.create({
    name: "Sales",
    branch: branch._id,
    status: "active",
    parent: manager._id,
  });

  const operations = await Role.create({
    name: "Operations",
    branch: branch._id,
    status: "active",
    parent: manager._id,
  });

  const accountant = await Role.create({
    name: "Accountant",
    branch: branch._id,
    status: "active",
    parent: manager._id,
  });

  if (!sales || !operations || !accountant) {
    throw new Error(
      "Failed to create role for sales or operations or accountant !"
    );
  }

  branch.roles = [
    adminRole._id,
    manager._id,
    sales._id,
    operations._id,
    accountant._id,
  ];

  branch.save();

  //! Create Organisation :
  await OrganisationSetting.create({
    name,
    address: destination,
    email: req.userAuth?.email,
    branch: branch._id,
  });

  //! Create Default Setting :
  await DefaultSetting.create({
    branch: branch._id,
  });

  //! Create InclusionExclusion :
  await InclusionExclusion.create({
    branch: branch._id,
  });

  //! Create Weather Settings :
  await WeatherSetting.create({
    branch: branch._id,
    city1: branch.destination,
  });

  //! Create AdditionalFeatures :
  await AdditionalFeature.create([
    {
      name: "add_query",
      branch: branch._id,
      user: req.userAuth._id,
      enabled: false,
    },
    {
      name: "whatsapp-bot",
      branch: branch._id,
      user: req.userAuth._id,
      enabled: false,
    },
    {
      name: "payment-gateway",
      branch: branch._id,
      user: req.userAuth._id,
      enabled: false,
    },
  ]);

  res
    .status(201)
    .json({ success: true, message: "Branch created successfully", branch });
});

export const getBranch = asyncHandler(async (req, res) => {
  const Branch = await req.getTenantModel("Branch", branchSchema);
  if (req?.userAuth?.userType === "admin") {
    const allBranches = await Branch.find().populate({
      path: "roles",
      model: "Role",
    });
    res
      .status(200)
      .json({ success: true, message: "All branches", branches: allBranches });
  } else {
    const branchId = req?.userAuth?.branch;
    if (!branchId) {
      throw new Error("Manager's branch not found !");
    }
    const managerBranch = await Branch.findById(branchId).populate({
      path: "roles",
      model: "Role",
    });
    res.json({
      success: true,
      message: "Branch fetched successfully !",
      branches: [managerBranch],
    });
  }
});

export const updateBranch = asyncHandler(async (req, res) => {
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const { branchId } = req.body;
  if (!branchId) {
    throw new Error("Branch id is required !");
  }
  const updatedBranch = await Branch.findByIdAndUpdate(
    branchId,
    { ...req.body, editedBy: req.userAuth?.firstName },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Branch updated successfully !",
    updatedBranch,
  });
});
