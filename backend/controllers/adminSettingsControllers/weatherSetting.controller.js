import asyncHandler from "express-async-handler";
import { WeatherSetting } from "../../models/AdminSettings/weatherSetting.js";

export const editWeatherSetting = asyncHandler(async (req, res) => {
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
  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await WeatherSetting.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Weather setting deleted successfully !" });
});
