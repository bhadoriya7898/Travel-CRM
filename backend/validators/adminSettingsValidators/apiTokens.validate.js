import { z } from "zod";

export const whatsappBotTokenValidator = z.object({
  TWILIO_AUTH_TOKEN: z.string().optional(),
  TWILIO_ACCOUNT_SID: z.string().optional(),
  TWILIO_CONFIRM_BTN_CONTENT_SID: z.string().optional(),
});

export const paymentGatewayValidator = z.object({
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),
});
