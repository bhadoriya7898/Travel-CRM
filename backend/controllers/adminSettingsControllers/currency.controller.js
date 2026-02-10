import asyncHandler from "express-async-handler";
import { Currency, currencySchema } from "../../models/AdminSettings/currency.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureCurrencyData,
} from "../../utils/parseExcelToJson.js";

export const getCurrencies = asyncHandler(async (req, res) => {
  const Currency = await req.getTenantModel("Currency", currencySchema);
  await req.getTenantModel("Branch", branchSchema);

  if (req.userAuth?.userType === "admin") {
    const currencies = await Currency.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All currencies fetched successfully !",
      currencies,
    });
  } else {
    const branch = req.userAuth?.branch;
    const currencies = await Currency.find({ branch });
    res.json({
      success: true,
      message: "All currencies fetched successfully !",
      currencies,
    });
  }
});

export const getCurrenciesByBranch = asyncHandler(async (req, res) => {
  const Currency = await req.getTenantModel("Currency", currencySchema);
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const currencies = await Currency.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Currency fetched successfully !",
    currencies,
  });
});

export const addCurrency = asyncHandler(async (req, res) => {
  const Currency = await req.getTenantModel("Currency", currencySchema);
  const currency = await Currency.create(req.body);
  res.json({
    success: true,
    message: "Currency created successfully !",
    currency,
  });
});

export const editCurrency = asyncHandler(async (req, res) => {
  const Currency = await req.getTenantModel("Currency", currencySchema);
  const { _id } = req.body;
  const updatedCurrency = await Currency.findByIdAndUpdate(_id, req.body);
  res.json({
    success: true,
    message: "Currency updated successfully !",
    updatedCurrency,
  });
});

export const addCurrenciesByExcel = asyncHandler(async (req, res) => {
  const Currency = await req.getTenantModel("Currency", currencySchema);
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

  const data = restructureCurrencyData(jsonData, branchExist._id);

  const currencies = await Currency.create(data);

  res.json({
    success: true,
    message: "Currencies added successfully !",
    currencies,
  });
});

export const deleteCurrency = asyncHandler(async (req, res) => {
  const Currency = await req.getTenantModel("Currency", currencySchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await Currency.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Currency deleted successfully !" });
});
