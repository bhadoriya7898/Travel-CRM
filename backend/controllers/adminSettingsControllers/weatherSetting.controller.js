import asyncHandler from "express-async-handler";
import {
  WeatherSetting,
  weatherSettingSchema,
} from "../../models/AdminSettings/weatherSetting.js";
import { Branch, branchSchema } from "../../models/Branch/branch.js";

export const editWeatherSetting = asyncHandler(async (req, res) => {
  const WeatherSetting = await req.getTenantModel(
    "WeatherSetting",
    weatherSettingSchema
  );

  const { _id } = req.body;
  const weatherSetting = await WeatherSetting.findByIdAndUpdate(_id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(201).json({
    success: true,
    message: "Weather setting updated successfully !",
    weatherSetting,
  });
});

export const getWeatherSetting = asyncHandler(async (req, res) => {
  const WeatherSetting = await req.getTenantModel(
    "WeatherSetting",
    weatherSettingSchema
  );
  await req.getTenantModel("Branch", branchSchema);

  const weatherSettings = await WeatherSetting.find().populate({
    path: "branch",
    model: "Branch",
  });
  res.status(200).json({
    success: true,
    message: "Weather settings fetched successfully !",
    weatherSettings,
  });
});

export const deleteWeatherSetting = asyncHandler(async (req, res) => {
  const WeatherSetting = await req.getTenantModel(
    "WeatherSetting",
    weatherSettingSchema
  );

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await WeatherSetting.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Weather setting deleted successfully !" });
});
