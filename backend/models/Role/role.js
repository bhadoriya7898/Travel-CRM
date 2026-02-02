import mongoose, { Schema } from "mongoose";

export const roleSchema = new Schema(
  {
    name: {
      type: "String",
      required: true,
    },
    company: {
      type: mongoose.Types.ObjectId,
      ref: "Company",
    },
    branch: {
      type: mongoose.Types.ObjectId,
      ref: "Branch",
    },
    parent: {
      type: mongoose.Types.ObjectId,
      ref: "Role",
      default: null,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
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

export const Role = mongoose.model("Role", roleSchema);
