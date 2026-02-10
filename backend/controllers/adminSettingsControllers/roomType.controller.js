import asyncHandler from "express-async-handler";
import { RoomType, roomTypeSchema } from "../../models/AdminSettings/roomType.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureRoomTypesData,
} from "../../utils/parseExcelToJson.js";

export const addRoomType = asyncHandler(async (req, res) => {
  const RoomType = await req.getTenantModel("RoomType", roomTypeSchema);

  const { name, branch, status } = req.body;

  if (!name || !branch) {
    throw new Error("Name & Branch is required !");
  }

  const roomType = await RoomType.create({
    name,
    branch,
    status,
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Room type created successfully !",
    roomType,
  });
});

export const editRoomType = asyncHandler(async (req, res) => {
  const RoomType = await req.getTenantModel("RoomType", roomTypeSchema);

  const { name, _id, status } = req.body;

  const updatedRoomType = await RoomType.findByIdAndUpdate(
    _id,
    { name, status },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Room type updated successfully !",
    updatedRoomType,
  });
});

export const getRoomTypes = asyncHandler(async (req, res) => {
  const RoomType = await req.getTenantModel("RoomType", roomTypeSchema);
  await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const roomTypes = await RoomType.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All room types fetched successfully !",
      roomTypes,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const roomTypes = await RoomType.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Room types fetched successfully !",
      roomTypes,
    });
  }
});

export const getRoomTypesByBranch = asyncHandler(async (req, res) => {
  const RoomType = await req.getTenantModel("RoomType", roomTypeSchema);
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const roomTypes = await RoomType.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Room types fetched successfully !",
    roomTypes,
  });
});

export const addRoomTypesByExcel = asyncHandler(async (req, res) => {
  const RoomType = await req.getTenantModel("RoomType", roomTypeSchema);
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

  const data = restructureRoomTypesData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id
  );

  const roomTypes = await RoomType.create(data);

  res.json({
    success: true,
    message: "Room Types added successfully !",
    roomTypes,
  });
});

export const deleteRoomType = asyncHandler(async (req, res) => {
  const RoomType = await req.getTenantModel("RoomType", roomTypeSchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await RoomType.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Room type deleted successfully !" });
});
