import asyncHandler from "express-async-handler";
import {
  DayItinerary,
  dayItinerarySchema,
} from "../../models/AdminSettings/dayItinerary.js";
import { deleteOldImage, getImagePath } from "../../utils/getImagePath.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureDayItineraryData,
} from "../../utils/parseExcelToJson.js";
import { Supplier, supplierSchema } from "../../models/AdminSettings/supplier.js";

export const addItinerary = asyncHandler(async (req, res) => {
  const DayItinerary = await req.getTenantModel(
    "DayItinerary",
    dayItinerarySchema
  );
  if (!req.file) {
    throw new Error("Image is required !");
  }

  const imgUrl = getImagePath(req.file.filename);

  const itinerary = await DayItinerary.create({
    ...req.body,
    image: imgUrl,
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Itinerary created successfully !",
    itinerary,
  });
});

export const editItinerary = asyncHandler(async (req, res) => {
  const DayItinerary = await req.getTenantModel(
    "DayItinerary",
    dayItinerarySchema
  );

  const { _id } = req.body;

  const dayItineraryExist = await DayItinerary.findById(_id);
  if (!dayItineraryExist) {
    throw new Error("Activity not found !");
  }
  let imgUrl = dayItineraryExist.image;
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

  const updatedItinerary = await DayItinerary.findByIdAndUpdate(
    _id,
    { ...req.body, image: imgUrl },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Itinerary updated successfully !",
    updatedItinerary,
  });
});

export const getItinerary = asyncHandler(async (req, res) => {
  const DayItinerary = await req.getTenantModel(
    "DayItinerary",
    dayItinerarySchema
  );
  await req.getTenantModel("Branch", branchSchema);

  if (req?.userAuth?.userType === "admin") {
    const itineraries = await DayItinerary.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All itineraries fetched successfully !",
      itineraries,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const itineraries = await DayItinerary.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Itinerary fetched successfully !",
      itineraries,
    });
  }
});

export const getItineraryByBranch = asyncHandler(async (req, res) => {
  const DayItinerary = await req.getTenantModel(
    "DayItinerary",
    dayItinerarySchema
  );
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const dayItineraries = await DayItinerary.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Day itinerary fetched successfully !",
    dayItineraries,
  });
});

export const addItinerariesByExcel = asyncHandler(async (req, res) => {
  const DayItinerary = await req.getTenantModel(
    "DayItinerary",
    dayItinerarySchema
  );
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

  const data = restructureDayItineraryData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id,
    supplierExist._id
  );

  const itineraries = await DayItinerary.create(data);

  res.json({
    success: true,
    message: "Day Itineraries added successfully !",
    itineraries,
  });
});

export const deleteDayItinerary = asyncHandler(async (req, res) => {
  const DayItinerary = await req.getTenantModel(
    "DayItinerary",
    dayItinerarySchema
  );

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await DayItinerary.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Day Itinerary deleted successfully !" });
});
