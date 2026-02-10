import asyncHandler from "express-async-handler";
import {
  MailSetting,
  mailSettingSchema,
} from "../../models/AdminSettings/mailSetting.js";

export const editMailSetting = asyncHandler(async (req, res) => {
  const MailSetting = await req.getTenantModel(
    "MailSetting",
    mailSettingSchema
  );

  const { user: userId } = req.body;

  if (userId.toString() !== req.userAuth?._id.toString()) {
    throw new Error("You can only change your mail settings !");
  }

  const mailSetting = await MailSetting.findOne({ user: userId });
  if (!mailSetting) {
    const newMailSetting = await MailSetting.create(req.body);
    res.status(201).json({
      success: true,
      message: "Mail settings created successfully !",
      mailSetting: newMailSetting,
    });
  } else {
    const updatedMailSetting = await MailSetting.findOneAndUpdate(
      { user: userId },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    res.status(201).json({
      success: true,
      message: "Mail setting updated successfully !",
      updatedMailSetting,
    });
  }
});

export const getMailSetting = asyncHandler(async (req, res) => {
  const MailSetting = await req.getTenantModel(
    "MailSetting",
    mailSettingSchema
  );
  const userId = req?.userAuth._id;
  const mailSetting = await MailSetting.findOne({ user: userId });
  if (!mailSetting) {
    throw new Error("Mail setting not found !");
  }
  res.json({
    success: true,
    message: "Mail setting fetched successfully !",
    mailSetting,
  });
});

export const deleteMailSetting = asyncHandler(async (req, res) => {
  const MailSetting = await req.getTenantModel(
    "MailSetting",
    mailSettingSchema
  );
  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await MailSetting.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Mail setting deleted successfully !" });
});
