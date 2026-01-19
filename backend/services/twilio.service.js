import { ApiToken } from "../models/ApiToken/apiToken.js";
import twilio from "twilio";

export const getTwilioClientByBranch = async (branchId) => {
  try {
    const apiTokens = await ApiToken.findOne({
      branch: branchId,
      name: "whatsapp-bot",
    });
    if (!apiTokens) {
      throw new Error("Api Token not found !");
    }
    const {
      TWILIO_AUTH_TOKEN,
      TWILIO_ACCOUNT_SID,
      TWILIO_CONFIRM_BTN_CONTENT_SID,
    } = apiTokens.tokens;
    if (
      !TWILIO_AUTH_TOKEN ||
      !TWILIO_ACCOUNT_SID ||
      !TWILIO_CONFIRM_BTN_CONTENT_SID
    ) {
      throw new Error("Twilio tokens missing !");
    }
    return {
      client: twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN),
      contentSid: TWILIO_CONFIRM_BTN_CONTENT_SID,
    };
  } catch (error) {
    console.log(error);
  }
};
