import mongoose, { Schema } from "mongoose";

const organisationSettingsSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      default: null,
    },
    address: {
      type: String,
      default: null,
    },
    gstn: {
      type: String,
      default: null,
    },
    state: {
      type: String,
      default: null,
    },
    country: {
      type: String,
      default: null,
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

export const OrganisationSetting = mongoose.model(
  "organisationsettings",
  organisationSettingsSchema
);

export { organisationSettingsSchema };
