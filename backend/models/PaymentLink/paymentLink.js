import mongoose, { Schema } from "mongoose";

export const paymentLinkSchema = new Schema({
  query: { type: mongoose.Types.ObjectId, ref: "Query", required: true },
  razorpayPaymentLinkId: { type: String, required: true },
  linkUrl: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  email: { type: String },
  phone: { type: String },
  status: {
    type: String,
    enum: ["created", "paid", "cancelled", "expired"],
    default: "created",
  },
  createdAt: { type: Date, default: Date.now },
  paidAt: { type: Date },
});

export const PaymentLink = mongoose.model("PaymentLink", paymentLinkSchema);
