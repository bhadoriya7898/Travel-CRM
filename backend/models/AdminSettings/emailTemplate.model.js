import mongoose, { Schema } from "mongoose";
import { EMAIL_TYPES } from "../../constants/emailTemplate.constant.js";

const emailTemplateSchema = new Schema(
  {
    type: {
      type: String,
      enum: EMAIL_TYPES,
      required: true,
    },
    header: {
      type: String,
      default: "",
    },
    footer: {
      type: String,
      default: "",
    },
    branch: {
      type: mongoose.Types.ObjectId,
      required: true,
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

export const EmailTemplate = mongoose.model(
  "EmailTemplate",
  emailTemplateSchema
);

export { emailTemplateSchema };
