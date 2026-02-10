import asyncHandler from "express-async-handler";
import {
  EmailTemplate,
  emailTemplateSchema,
} from "../../models/AdminSettings/emailTemplate.model.js";
import { EMAIL_TYPES } from "../../constants/emailTemplate.constant.js";
import { getEmailTemplate } from "../../services/emailTemplate/emailTemplate.service.js";

export const getEmailTemplateByType = asyncHandler(async (req, res) => {
  const EmailTemplate = await req.getTenantModel(
    "EmailTemplate",
    emailTemplateSchema
  );

  const { type, branch } = req.query;
  if (!type || !branch) {
    throw new Error("Type and branch is required !");
  }
  const template = await getEmailTemplate(EmailTemplate, type, branch);
  if (!template) {
    throw new Error(`Email template not found for ${type}`);
  }
  res.json({
    success: true,
    message: "Email template fetched successfully !",
    template,
  });
});

export const updateEmailTemplate = asyncHandler(async (req, res) => {
  const EmailTemplate = await req.getTenantModel(
    "EmailTemplate",
    emailTemplateSchema
  );

  const { type, branch, header, footer } = req.body;
  if (!type || !branch || !EMAIL_TYPES.includes(type)) {
    throw new Error("Invalid type and branch !");
  }
  if (!header && !footer) {
    throw new Error("Header or Footer is required !");
  }

  const template = await EmailTemplate.findOneAndUpdate(
    { type, branch },
    { type, branch, header, footer },
    { new: true, runValidators: true, upsert: true }
  );

  res.status(201).json({
    success: true,
    message: "Email template updated successfully !",
    template,
  });
});
