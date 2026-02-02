import mongoose, { Schema } from "mongoose";

export const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },
    mobile: {
      type: String,
    },
    website: {
      type: String,
    },
    userType: {
      type: String,
      enum: ["superAdmin", "admin", "manager", "employee"],
      default: "employee",
    },
    company: {
      type: mongoose.Types.ObjectId,
      ref: "Company",
    },
    superAdmin: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    rolePriority: { type: Number, default: 1 },
    role: {
      type: mongoose.Types.ObjectId,
      ref: "Role",
    },
    branch: {
      type: mongoose.Types.ObjectId,
      ref: "Branch",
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

export const User = mongoose.model("User", userSchema);
