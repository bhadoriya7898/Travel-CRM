import mongoose, { Schema } from "mongoose";

const mailSettingSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    smtpServer: {
      type: String,
    },
    port: {
      type: Number,
    },
    securityType: {
      type: String,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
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

export const MailSetting = mongoose.model("MailSetting", mailSettingSchema);

export { mailSettingSchema };
