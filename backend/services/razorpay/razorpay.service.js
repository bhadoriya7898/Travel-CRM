import Razorpay from "razorpay";
import { ApiToken } from "../../models/ApiToken/apiToken.js";

export const getRazorClientByBranch = async (branchId) => {
  const apiTokens = await ApiToken.findOne({
    branch: branchId,
    name: "payment-gateway",
  });
  if (!apiTokens) {
    throw new Error("Api tokens not found !");
  }
  const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET } =
    apiTokens.tokens;
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET || !RAZORPAY_WEBHOOK_SECRET) {
    throw new Error("Razorpay keys missing !");
  }
  const razor = new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET,
  });
  return razor;
};
