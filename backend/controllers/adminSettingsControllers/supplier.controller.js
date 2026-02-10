import asyncHandler from "express-async-handler";
import { Supplier, supplierSchema } from "../../models/AdminSettings/supplier.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restrucutreSuppliersData,
} from "../../utils/parseExcelToJson.js";

export const addSupplier = asyncHandler(async (req, res) => {
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);

  const supplier = await Supplier.create({
    ...req.body,
    addBy: req.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Supplier created successfully !",
    supplier,
  });
});

export const editSupplier = asyncHandler(async (req, res) => {
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);

  const { _id } = req.body;

  const updatedSupplier = await Supplier.findByIdAndUpdate(
    _id,
    { ...req.body, addBy: req.userAuth?.firstName },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Supplier updated successfully !",
    updatedSupplier,
  });
});

export const getSuppliers = asyncHandler(async (req, res) => {
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);
  await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const suppliers = await Supplier.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All suppliers fetched successfully !",
      suppliers,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const suppliers = await Supplier.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Suppliers fetched successfully !",
      suppliers,
    });
  }
});

export const addSuppliersByExcel = asyncHandler(async (req, res) => {
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);

  if (!req.file || !req.file.buffer) {
    throw new Error("File not found. Please reupload !");
  }
  const { branchId } = req.params;
  const branchExist = await Branch.findById(branchId);
  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }

  const jsonData = parseExcelToJson(req.file.buffer);
  const parsedData = restrucutreSuppliersData(
    jsonData,
    req.userAuth?.firstName,
    branchExist._id
  );
  const suppliers = await Supplier.create(parsedData);
  res.json({
    success: true,
    message: "Suppliers added successfully !",
    suppliers,
  });
});

export const deleteSupplier = asyncHandler(async (req, res) => {
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await Supplier.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Supplier deleted successfully !" });
});

export const getSuppliersByBranch = asyncHandler(async (req, res) => {
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const suppliers = await Supplier.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Suppliers fetched successfully !",
    suppliers,
  });
});
