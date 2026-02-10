import asyncHandler from "express-async-handler";
import { Hotel, hotelSchema } from "../../models/AdminSettings/hotel.js";
import { deleteOldImage, getImagePath } from "../../utils/getImagePath.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureMultipleHotels,
} from "../../utils/parseExcelToJson.js";
import { hotelPriceValidator } from "../../validators/adminSettingsValidators/hotel.validate.js";
import { zodError } from "../../utils/zodError.js";
import { Supplier, supplierSchema } from "../../models/AdminSettings/supplier.js";
import { isDateRangeWithin } from "../../utils/utils.js";
import { roomTypeSchema } from "../../models/AdminSettings/roomType.js";
import { mealPlanSchema } from "../../models/AdminSettings/mealPlan.js";

export const addHotel = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);
  if (!req.file) {
    throw new Error("Image is required !");
  }
  const imgUrl = getImagePath(req.file.filename);

  if (!imgUrl) {
    throw new Error("Image url not found !");
  }

  const hotel = await Hotel.create({
    ...req.body,
    addBy: req?.userAuth?.firstName,
    image: imgUrl,
  });

  res.status(201).json({
    success: true,
    message: "Hotel created successfully !",
    hotel,
  });
});

export const updateHotelPrice = asyncHandler(async (req, res, next) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);

  const { hotelId } = req.params;
  const { _id } = req.body;
  if (_id) {
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      throw new Error("Hotel not found !");
    }
    const result = hotelPriceValidator.safeParse(req.body);
    if (!result.success) {
      next(zodError("Hotel price validation error !", result.error));
      return;
    }
    hotel.price = hotel.price.map((price) =>
      price._id.toString() === _id ? { ...price, ...result.data } : price
    );

    await hotel.save();
    res.status(201).json({
      success: true,
      message: "Hotel price updated successfully !",
      hotel,
    });
  } else {
    const result = hotelPriceValidator.safeParse(req.body);
    if (!result.success) {
      next(zodError("Hotel price validation error !", result.error));
      return;
    }
    const updatedHotelPrice = await Hotel.findByIdAndUpdate(
      hotelId,
      {
        $push: {
          price: result.data,
        },
      },
      { new: true, runValidators: true }
    );
    res.json({
      success: true,
      message: "Hotel price added successfully !",
      updatedHotelPrice,
    });
  }
});

export const editHotel = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);
  const { _id } = req.body;

  const hotelExist = await Hotel.findById(_id);
  if (!hotelExist) {
    throw new Error("Hotel not found !");
  }
  let imgUrl = hotelExist.image;
  if (req.file) {
    //! Delete Old Image
    if (imgUrl) {
      const imgArr = imgUrl.split("/");
      const oldImgName = imgArr[imgArr.length - 1];
      deleteOldImage(oldImgName);
    }
    //! Add New Image
    imgUrl = getImagePath(req.file.filename);
  }

  if (!imgUrl) {
    throw new Error("Image url not found !");
  }

  const updatedHotel = await Hotel.findByIdAndUpdate(
    _id,
    { ...req.body, image: imgUrl },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Hotel updated successfully !",
    updatedHotel,
  });
});

export const getHotels = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);
  await req.getTenantModel("Branch", branchSchema);
  await req.getTenantModel("RoomType", roomTypeSchema);
  await req.getTenantModel("MealPlan", mealPlanSchema);

  if (req?.userAuth?.userType === "admin") {
    const hotels = await Hotel.find()
      .populate({
        path: "branch",
        model: "Branch",
      })
      .populate({
        path: "price",
        populate: {
          path: "roomType",
          model: "RoomType",
        },
      })
      .populate({
        path: "price",
        populate: {
          path: "mealPlan",
          model: "MealPlan",
        },
      });
    res.json({
      success: true,
      message: "All hotels fetched successfully !",
      hotels,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const hotels = await Hotel.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Hotels fetched successfully !",
      hotels,
    });
  }
});

export const getHotelsByBranch = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);
  await req.getTenantModel("Branch", branchSchema);

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const hotels = await Hotel.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Hotels fetched successfully !",
    hotels,
  });
});

export const getHotelsByBranchAndDate = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);
  await req.getTenantModel("RoomType", roomTypeSchema);
  await req.getTenantModel("MealPlan", mealPlanSchema);

  const { branch, date } = req.query;
  if (!branch || !date)
    throw new Error("Branch, startDate and endDate is required !");

  const hotels = await Hotel.find({ branch })
    .populate({
      path: "price",
      populate: {
        path: "roomType",
        model: "RoomType",
      },
    })
    .populate({
      path: "price",
      populate: {
        path: "mealPlan",
        model: "MealPlan",
      },
    })
    .lean();
  const filteredHotels = [];

  hotels.forEach((hotel) => {
    const price = hotel.price.filter(({ fromDate, toDate }) =>
      isDateRangeWithin(fromDate, toDate, date)
    );

    if (price && price.length !== 0) {
      filteredHotels.push({ ...hotel, price });
    }
  });

  res.json({
    success: true,
    message: "Hotels fetched successfully",
    hotels: filteredHotels,
  });
});

export const addHotelsByExcel = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);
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

  const data = restructureMultipleHotels(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id,
    supplierExist._id
  );

  const hotels = await Hotel.create(data);

  res.json({ success: true, message: "Hotels added successfully !", hotels });
});

export const deleteHotel = asyncHandler(async (req, res) => {
  const Hotel = await req.getTenantModel("Hotel", hotelSchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await Hotel.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Hotel deleted successfully !" });
});
