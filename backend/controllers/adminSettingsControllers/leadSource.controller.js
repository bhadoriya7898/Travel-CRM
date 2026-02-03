import asyncHandler from "express-async-handler";
import { leadSourceSchema } from "../../models/AdminSettings/leadSource.js";
import { branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureLeadSourceData,
} from "../../utils/parseExcelToJson.js";

export const addLeadSource = asyncHandler(async (req, res) => {
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const { name, branch, status } = req.body;

  if (!name || !branch) {
    throw new Error("Name & Branch is required !");
  }

  const leadSource = await LeadSource.create({
    name,
    branch,
    status,
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Lead source created successfully !",
    leadSource,
  });
});

export const editLeadSource = asyncHandler(async (req, res) => {
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const { name, _id, status } = req.body;

  const updatedLeadSource = await LeadSource.findByIdAndUpdate(
    _id,
    { name, status },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Lead source updated successfully !",
    updatedLeadSource,
  });
});

export const getLeadSource = asyncHandler(async (req, res) => {
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  // Skipping populate Branch to avoid cross-db issues and match destination fix
  // await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const leadSources = await LeadSource.find();
    res.json({
      success: true,
      message: "All lead sources fetched successfully !",
      leadSources,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const leadSources = await LeadSource.find({ branch });
    res.json({
      success: true,
      message: "Lead sources fetched successfully !",
      leadSources,
    });
  }
});

export const getLeadSourceByBranch = asyncHandler(async (req, res) => {
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const { branchId } = req.params;
  
  if (!branchId) {
    throw new Error("Branch is required !");
  }
  
  const leadSources = await LeadSource.find({ branch: branchId });
  
  res.json({
    success: true,
    message: "Lead sources fetched successfully !",
    leadSources,
  });
});

export const addLeadSourcesByExcel = asyncHandler(async (req, res) => {
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);

  if (!req.file || !req.file.buffer) {
    throw new Error("File not found. Please reupload !");
  }

  const { branchId } = req.params;

  if (!branchId) {
    throw new Error("Branch id not found !");
  }

  const branchExist = await Branch.findById(branchId);

  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }

  const jsonData = parseExcelToJson(req.file.buffer);

  const data = restructureLeadSourceData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id
  );

  const leadSources = await LeadSource.create(data);

  res.json({
    success: true,
    message: "Lead sources added successfully !",
    leadSources,
  });
});

export const deleteLeadSource = asyncHandler(async (req, res) => {
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await LeadSource.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Lead source deleted successfully !" });
});
