import asyncHandler from "express-async-handler";
import { Tax, taxSchema } from "../../models/AdminSettings/tax.js";

export const addTax = asyncHandler(async (req, res) => {
  const Tax = await req.getTenantModel("Tax", taxSchema);

  const { branch, name, percentage, status } = req.body;
  if (!branch || !name || isNaN(percentage))
    throw new Error("Branch,name and percentage is invalid !");

  const tax = await Tax.create({
    branch,
    name,
    percentage,
    status,
    user: req.userAuth._id,
  });

  res
    .status(201)
    .json({ success: true, message: "Tax added successfully !", tax });
});

export const getTaxesByBranch = asyncHandler(async (req, res) => {
  const Tax = await req.getTenantModel("Tax", taxSchema);

  const { branchId } = req.params;
  if (!branchId) throw new Error("Branch id is required !");
  const taxes = await Tax.find({ branch: branchId });
  res.json({ success: true, message: "Taxes fetched successfully !", taxes });
});

export const getTaxes = asyncHandler(async (req, res) => {
  const Tax = await req.getTenantModel("Tax", taxSchema);

  const taxes = await Tax.find({});
  res.json({ success: true, message: "Taxes fetched successfully !", taxes });
});

export const editTax = asyncHandler(async (req, res) => {
  const Tax = await req.getTenantModel("Tax", taxSchema);

  const { name, percentage, status } = req.body;
  const { taxId } = req.params;

  if (!taxId) throw new Error("Tax id is required !");

  if (!name || isNaN(percentage))
    throw new Error("Branch,name and percentage is invalid !");

  const updatedTax = await Tax.findByIdAndUpdate(
    taxId,
    { name, percentage, status },
    { new: true, runValidators: true }
  );

  if (!updatedTax) throw new Error("Failed to update tax. Please try again");

  res
    .status(201)
    .json({ success: true, message: "Tax updated successfully !", updatedTax });
});
