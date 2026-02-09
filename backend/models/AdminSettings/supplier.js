import mongoose, { Schema } from "mongoose";

export const supplierSchema = new Schema(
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
    },
    mobile: {
      type: String,
    },
    address: {
      type: String,
    },
    companyName: {
      type: String,
    },
    city: {
      type: String,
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

export const Supplier = mongoose.model("Supplier", supplierSchema);

