import twilio from "twilio";
import "dotenv/config";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
export const confirmBtnSid = process.env.TWILIO_CONFIRM_BTN_CONTENT_SID;

export const client = twilio(accountSid, authToken);
