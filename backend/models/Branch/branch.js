import mongoose, { Schema } from "mongoose";

export const branchSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    company: {
      type: mongoose.Types.ObjectId,
      ref: "Company",
    },
    destination: {
      type: String,
      required: true,
    },
    editedBy: {
      type: String,
      default: null,
    },
    roles: [
      {
        type: mongoose.Types.ObjectId,
        ref: "Role",
      },
    ],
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

export const Branch = mongoose.model("Branch", branchSchema);
