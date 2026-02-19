import asyncHandler from "express-async-handler";
import { Transfer, transferSchema } from "../../models/AdminSettings/transfer.js";
import { deleteOldImage, getImagePath } from "../../utils/getImagePath.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureTransferData,
} from "../../utils/parseExcelToJson.js";
import { transferPriceValidator } from "../../validators/adminSettingsValidators/transfer.validate.js";
import { zodError } from "../../utils/zodError.js";
import { isDateRangeWithin } from "../../utils/utils.js";
import { supplierSchema } from "../../models/AdminSettings/supplier.js";

export const addTransfer = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);

  if (!req.file) {
    throw new Error("Image is required !");
  }

  const imgUrl = getImagePath(req.file.filename);

  const transfer = await Transfer.create({
    ...req.body,
    image: imgUrl,
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Transfer created successfully !",
    transfer,
  });
});

export const updateTransferPrice = asyncHandler(async (req, res, next) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);
  const { transferId } = req.params;
  const { _id } = req.body;
  if (_id) {
    const transfer = await Transfer.findById(transferId);
    if (!transfer) {
      throw new Error("Transfer not found !");
    }

    const result = transferPriceValidator.safeParse(req.body);
    if (!result.success) {
      next(zodError("Transfer price validation error !", result.error));
      return;
    }

    transfer.price = transfer.price.map((price) =>
      price._id.toString() === _id ? { ...price, ...result.data } : price
    );

    await transfer.save();

    res.status(201).json({
      success: true,
      message: "Transfer price updated successfully !",
      transfer,
    });
  } else {
    const result = transferPriceValidator.safeParse(req.body);
    if (!result.success) {
      next(zodError("Transfer price validation error !", result.error));
      return;
    }

    const updatedTransferPrice = await Transfer.findByIdAndUpdate(
      transferId,
      {
        $push: {
          price: result.data,
        },
      },
      { new: true, runValidators: true }
    );
    res.json({
      success: true,
      message: "Transfer price added successfully !",
      updatedTransferPrice,
    });
  }
});

export const editTransfer = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);

  const { _id } = req.body;

  const transferExist = await Transfer.findById(_id);
  if (!transferExist) {
    throw new Error("Transfer not found !");
  }
  let imgUrl = transferExist.image;
  if (req.file) {
    //! Delete Old Image
    const imgArr = imgUrl.split("/");
    const oldImgName = imgArr[imgArr.length - 1];
    deleteOldImage(oldImgName);
    //! Add New Image
    imgUrl = getImagePath(req.file.filename);
  }

  if (!imgUrl) {
    throw new Error("Image url not found !");
  }

  const updatedTransfer = await Transfer.findByIdAndUpdate(
    _id,
    { ...req.body, image: imgUrl },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Transfer updated successfully !",
    updatedTransfer,
  });
});

export const getTransfers = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);

  if (req?.userAuth?.userType === "admin") {
    const transfers = await Transfer.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All transfers fetched successfully !",
      transfers,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const transfers = await Transfer.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Transfers fetched successfully !",
      transfers,
    });
  }
});

export const getTransfersByBranch = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const transfers = await Transfer.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Transfers fetched successfully !",
    transfers,
  });
});

export const getTransfersByBranchAndDate = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);

  const { branch, date } = req.query;
  if (!branch || !date) throw new Error("Branch and date is required !");

  const transfers = await Transfer.find({ branch }).lean();

  const filteredTransfers = [];

  transfers.forEach((transfer) => {
    const price =
      transfer.price?.filter(({ fromDate, toDate }) =>
        isDateRangeWithin(fromDate, toDate, date)
      ) || [];

    if (price && price.length !== 0) {
      filteredTransfers.push({ ...transfer, price });
    }
  });

  res.json({
    success: true,
    message: "Transfers fetched successfully",
    transfers: filteredTransfers,
  });
});

export const addTransfersByExcel = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Supplier = await req.getTenantModel("Supplier", supplierSchema);

  if (!req.file || !req.file.buffer) {
    throw new Error("File not found. Please reupload !");
  }

  const { branchId, supplierId } = req.params;

  if (!branchId) {
    throw new Error("Branch id not found !");
  }
  if (!supplierId) {
    throw new Error("Supplier id not found !");
  }

  const branchExist = await Branch.findById(branchId);
  const supplierExist = await Supplier.findById(supplierId);

  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }
  if (!supplierExist) {
    throw new Error("Supplier does not exist !");
  }

  const jsonData = parseExcelToJson(req.file.buffer);

  const data = restructureTransferData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id,
    supplierExist._id
  );

  const transfers = await Transfer.create(data);

  res.json({
    success: true,
    message: "Transfers added successfully !",
    transfers,
  });
});

export const deleteTransfer = asyncHandler(async (req, res) => {
  const Transfer = await req.getTenantModel("Transfer", transferSchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await Transfer.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Transfer deleted successfully !" });
});
