import mongoose, { Schema } from "mongoose";

const additionalFeaturesSchema = new Schema(
  {
    name: {
      type: String,
      enum: ["add_query", "whatsapp-bot", "payment-gateway"],
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true,
    },
    enabled: {
      type: Boolean,
      default: false,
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

export const AdditionalFeature = mongoose.model(
  "AdditionalFeature",
  additionalFeaturesSchema
);

export { additionalFeaturesSchema };
