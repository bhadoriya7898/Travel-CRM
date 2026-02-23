import asyncHandler from "express-async-handler";
import { apiTokenSchema } from "../../models/ApiToken/apiToken.js";
import {
  paymentGatewayValidator,
  whatsappBotTokenValidator,
} from "../../validators/adminSettingsValidators/apiTokens.validate.js";

export const getApiToken = asyncHandler(async (req, res) => {
  const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);
  if (req.userAuth.userType === "admin") {
    const tokens = await ApiToken.find({});
    res.json({
      success: true,
      message: "Tokens fetched successfully !",
      tokens,
    });
  } else {
    const userId = req.userAuth._id;
    const branch = req.userAuth.branch;
    const token = await ApiToken.findOne({ user: userId, branch });
    res.json({
      success: true,
      message: "Token fetched successfully !",
      tokens: [token],
    });
  }
});

export const updateApiToken = asyncHandler(async (req, res) => {
  const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);
  const { branch, feature, tokens } = req.body;

  const availableFeatures = ["add_query", "whatsapp-bot", "payment-gateway"];

  if (!branch || !feature) {
    throw new Error("Branch and name is required !");
  }
  if (!availableFeatures.includes(feature)) {
    throw new Error("Invalid name value !");
  }
  const apiTokens = await ApiToken.findOne({ branch, name: feature });
  if (feature === "whatsapp-bot") {
    const result = whatsappBotTokenValidator.safeParse(tokens);
    if (!result.success) {
      throw new Error("Whatsapp-bot tokens validation failed !");
    }
    const { data } = result;
    apiTokens.tokens = {
      TWILIO_AUTH_TOKEN:
        data.TWILIO_AUTH_TOKEN || apiTokens.tokens?.TWILIO_AUTH_TOKEN,
      TWILIO_ACCOUNT_SID:
        data.TWILIO_ACCOUNT_SID || apiTokens.tokens?.TWILIO_ACCOUNT_SID,
      TWILIO_CONFIRM_BTN_CONTENT_SID:
        data.TWILIO_CONFIRM_BTN_CONTENT_SID ||
        apiTokens.tokens?.TWILIO_CONFIRM_BTN_CONTENT_SID,
    };
  } else if (feature === "payment-gateway") {
    const result = paymentGatewayValidator.safeParse(tokens);
    if (!result.success) {
      throw new Error("Payment Gateway tokens validation failed !");
    }
    const { data } = result;
    apiTokens.tokens = {
      RAZORPAY_KEY_ID:
        data.RAZORPAY_KEY_ID || apiTokens.tokens?.RAZORPAY_KEY_ID,
      RAZORPAY_KEY_SECRET:
        data.RAZORPAY_KEY_SECRET || apiTokens.tokens?.RAZORPAY_KEY_SECRET,
      RAZORPAY_WEBHOOK_SECRET:
        data.RAZORPAY_WEBHOOK_SECRET ||
        apiTokens.tokens?.RAZORPAY_WEBHOOK_SECRET,
    };
  }
  await apiTokens.save();
  res.status(201).json({
    success: true,
    message: "Api Tokens updated successfully !",
    apiTokens,
  });
});

export const getApiTokenByFeature = asyncHandler(async (req, res) => {
  const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);
  const { feature, branch } = req.query;
  const availableFeatures = ["add_query", "whatsapp-bot", "payment-gateway"];
  if (!feature || !availableFeatures.includes(feature)) {
    throw new Error("Feature not found !");
  }
  if (!branch) {
    throw new Error("Branch not found !");
  }
  const apiToken = await ApiToken.findOne({ branch, name: feature });
  res.json({
    success: true,
    message: "Api token fetched successfully !",
    apiToken,
  });
});
