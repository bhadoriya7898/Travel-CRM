import asyncHandler from "express-async-handler";
import { Activity } from "../../models/AdminSettings/activity.js";
import { deleteOldImage, getImagePath } from "../../utils/getImagePath.js";
import { Branch } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restructureActivityData,
} from "../../utils/parseExcelToJson.js";
import { activityPriceValidator } from "../../validators/adminSettingsValidators/activity.validate.js";
import { Supplier } from "../../models/AdminSettings/supplier.js";
import { isDateRangeWithin } from "../../utils/utils.js";

export const addActivity = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new Error("Image is required !");
  }

  const imgUrl = getImagePath(req.file.filename);

  if (!imgUrl) {
    throw new Error("Image url not found !");
  }

  const activity = await Activity.create({
    ...req.body,
    image: imgUrl,
    addBy: req?.userAuth?.firstName,
  });

  res.status(201).json({
    success: true,
    message: "Activity created successfully !",
    activity,
  });
});

export const updateActivityPrice = asyncHandler(async (req, res, next) => {
  const { activityId } = req.params;
  const { _id } = req.body;
  if (_id) {
    const activity = await Activity.findById(activityId);
    if (!activity) {
      throw new Error("Activity not found !");
    }
    const result = activityPriceValidator.safeParse(req.body);
    if (!result.success) {
      next(zodError("Activity price validation error !", result.error));
      return;
    }

    activity.price = activity.price.map((price) =>
      price._id.toString() === _id ? { ...price, ...result.data } : price
    );

    await activity.save();

    res.status(201).json({
      success: true,
      message: "Activity price updated successfully !",
      activity,
    });
  } else {
    const result = activityPriceValidator.safeParse(req.body);
    if (!result.success) {
      next(zodError("Activity price validation error !", result.error));
      return;
    }
    const updatedActivityPrice = await Activity.findByIdAndUpdate(
      activityId,
      {
        $push: {
          price: result.data,
        },
      },
      { new: true, runValidators: true }
    );
    res.json({
      success: true,
      message: "Activity price added successfully !",
      updatedActivityPrice,
    });
  }
});

export const editActivity = asyncHandler(async (req, res) => {
  const { _id } = req.body;

  const activityExist = await Activity.findById(_id);
  if (!activityExist) {
    throw new Error("Activity not found !");
  }
  let imgUrl = activityExist.image;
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

  const updatedActivity = await Activity.findByIdAndUpdate(
    _id,
    { ...req.body, image: imgUrl },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Activity updated successfully !",
    updatedActivity,
  });
});

export const getActivities = asyncHandler(async (req, res) => {
  if (req?.userAuth?.userType === "admin") {
    const activities = await Activity.find().populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "All activities fetched successfully !",
      activities,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const activities = await Activity.find({ branch });
    res.json({
      success: true,
      message: "Activites fetched successfully !",
      activities,
    });
  }
});

export const getActivitiesByBranch = asyncHandler(async (req, res) => {
  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const activities = await Activity.find({ branch }).populate({
    path: "branch",
    model: "Branch",
  });
  res.json({
    success: true,
    message: "Activities fetched successfully !",
    activities,
  });
});

export const getActivitiesByBranchAndDate = asyncHandler(async (req, res) => {
  const { branch, date } = req.query;
  if (!branch || !date) throw new Error("Branch and date is required !");

  const activities = await Activity.find({ branch }).lean();

  const filteredActivities = [];

  activities.forEach((activity) => {
    const price =
      activity.price?.filter(({ fromDate, toDate }) =>
        isDateRangeWithin(fromDate, toDate, date)
      ) || [];

    if (price && price.length !== 0) {
      filteredActivities.push({ ...activity, price });
    }
  });

  res.json({
    success: true,
    message: "Activities fetched successfully",
    activities: filteredActivities,
  });
});

export const addActivitiesByExcel = asyncHandler(async (req, res) => {
  if (!req.file || !req.file.buffer) {
    throw new Error("File not found. Please reupload !");
  }

  const { branchId, supplierId } = req.params;

  if (!supplierId) {
    throw new Error("Supplier id not found !");
  }
  if (!branchId) {
    throw new Error("Branch id not found !");
  }
  const supplierExist = await Supplier.findById(supplierId);
  const branchExist = await Branch.findById(branchId);
  if (!supplierExist) {
    throw new Error(
      "Supplier does not exist. Please add supplier in admin settings."
    );
  }
  if (!branchExist) {
    throw new Error("Branch does not exist.");
  }

  const jsonData = parseExcelToJson(req.file.buffer);

  const data = restructureActivityData(
    jsonData,
    req?.userAuth?.firstName,
    branchExist._id,
    supplierExist._id
  );

  const activities = await Activity.create(data);

  res.json({
    success: true,
    message: "Activities added successfully !",
    activities,
  });
});

export const deleteActivity = asyncHandler(async (req, res) => {
  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await Activity.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Activity deleted successfully !" });
});
