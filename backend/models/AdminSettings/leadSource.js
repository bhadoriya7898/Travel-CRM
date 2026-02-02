import mongoose, { Schema } from "mongoose";

export const leadSourceSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    status: {
      type: "String",
      enum: ["active", "inactive"],
      default: "active",
    },
    addBy: {
      type: String,
      required: true,
    },
    branch: {
      type: mongoose.Types.ObjectId,
      ref: "Branch",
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

export const LeadSource = mongoose.model("LeadSource", leadSourceSchema);
