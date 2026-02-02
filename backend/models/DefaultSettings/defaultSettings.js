import mongoose, { Schema } from "mongoose";

const defaultSettingsSchema = new Schema(
  {
    itineraryLogo: {
      type: String,
      default: "",
    },
    invoiceTermsConditions: {
      type: String,
      default: "",
    },
    packageTermsConditions: {
      type: String,
      default: "",
    },
    bankInformation: {
      type: String,
      default: "",
    },
    url: {
      type: String,
      default: "",
    },
    branch: {
      type: mongoose.Types.ObjectId,
      ref: "Branch",
      required: true,
      unique: true,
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

export const DefaultSetting = mongoose.model(
  "DefaultSetting",
  defaultSettingsSchema
);

export { defaultSettingsSchema };
