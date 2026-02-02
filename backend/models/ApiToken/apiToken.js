import mongoose, { Schema } from "mongoose";

export const apiTokenSchema = new Schema(
  {
    name: {
      type: String,
      enum: ["add_query", "whatsapp-bot", "payment-gateway"],
      required: true,
    },
    tokens: {
      type: {},
      default: {},
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  }
);

export const ApiToken = mongoose.model("ApiToken", apiTokenSchema);
