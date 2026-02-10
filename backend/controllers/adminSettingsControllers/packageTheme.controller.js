import asyncHandler from "express-async-handler";
import { PackageTheme, packageThemeSchema } from "../../models/AdminSettings/packageTheme.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import { parseExcelToJson } from "../../utils/parseExcelToJson.js";
import { getImagePath } from "../../utils/getImagePath.js";

export const addPackageTheme = asyncHandler(async (req, res) => {
  const PackageTheme = await req.getTenantModel(
    "PackageTheme",
    packageThemeSchema
  );

  const { name, branch, status } = req.body;

  if (!name || !branch) {
    throw new Error("Name & Branch is required !");
  }

  const imgUrl = getImagePath(req.file.filename);

  const pckTheme = await PackageTheme.create({
    name,
    branch,
    status,
    image: imgUrl || "",
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Package theme created successfully !",
    pckTheme,
  });
});

export const editPackageTheme = asyncHandler(async (req, res) => {
  const PackageTheme = await req.getTenantModel(
    "PackageTheme",
    packageThemeSchema
  );

  const { name, _id, status } = req.body;

  const updatedPackageTheme = await PackageTheme.findByIdAndUpdate(
    _id,
    { name, status },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Package Theme updated successfully !",
    updatedPackageTheme,
  });
});

export const getPackageTheme = asyncHandler(async (req, res) => {
  const PackageTheme = await req.getTenantModel(
    "PackageTheme",
    packageThemeSchema
  );
  await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const pckThemes = await PackageTheme.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All package themes fetched successfully !",
      pckThemes,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const pckThemes = await PackageTheme.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Package themes fetched successfully !",
      pckThemes,
    });
  }
});

export const getPackageThemeByBranch = asyncHandler(async (req, res) => {
  const PackageTheme = await req.getTenantModel(
    "PackageTheme",
    packageThemeSchema
  );
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const packageThemes = await PackageTheme.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Package themes fetched successfully !",
    packageThemes,
  });
});

export const addPackageThemesByExcel = asyncHandler(async (req, res) => {
  const PackageTheme = await req.getTenantModel(
    "PackageTheme",
    packageThemeSchema
  );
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

  const data = restructurePackageThemesData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id
  );

  const packageThemes = await PackageTheme.create(data);

  res.json({
    success: true,
    message: "Package themes added successfully !",
    packageThemes,
  });
});

export const deletePackageTheme = asyncHandler(async (req, res) => {
  const PackageTheme = await req.getTenantModel(
    "PackageTheme",
    packageThemeSchema
  );

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await PackageTheme.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Package theme deleted successfully !" });
});
