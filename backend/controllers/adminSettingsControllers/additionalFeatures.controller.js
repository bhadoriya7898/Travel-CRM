import asyncHandler from "express-async-handler";
import {
  AdditionalFeature,
  additionalFeaturesSchema,
} from "../../models/AdminSettings/additionalFeatures.js";
import { ApiToken, apiTokenSchema } from "../../models/ApiToken/apiToken.js";

export const toggleFeature = asyncHandler(async (req, res) => {
  const AdditionalFeature = await req.getTenantModel(
    "AdditionalFeature",
    additionalFeaturesSchema
  );
  const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);

  const { name, branch, user } = req.body;
  if (!name || !branch || !user) {
    throw new Error("Missing required fields !");
  }
  const feature = await AdditionalFeature.findOne({ name, branch, user });
  feature.enabled = !feature.enabled;
  if (feature.enabled) {
    await ApiToken.create({ name, branch, user, tokens: {} });
  } else {
    await ApiToken.findOneAndDelete({ name, branch });
  }
  await feature.save();
  res.status(201).json({
    success: true,
    message: `Feature ${feature.enabled ? "Enabled" : "Disabled"}`,
    feature,
  });
});

export const getFeauture = asyncHandler(async (req, res) => {
  const AdditionalFeature = await req.getTenantModel(
    "AdditionalFeature",
    additionalFeaturesSchema
  );

  const { feature, branch } = req.query;
  const additionalFeature = await AdditionalFeature.findOne({
    name: feature,
    branch,
  });
  res.json({
    success: true,
    message: "Addition feature fetched !",
    additionalFeature,
  });
});
