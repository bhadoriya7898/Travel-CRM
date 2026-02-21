import mongoose, { Schema } from "mongoose";

const companySchema = new Schema(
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
    mobile: {
      type: String,
    },
    DB_URI:{
      type: String,
      required: true,
      unique: true,
    },
    address: {
      type: String,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    branch: {
      type: Number,
      required: true,
    },
    employees: {
      type: Number,
      required: true,
    },
    subscription: {
      plan: {
        type: String,
        enum: ["free_trial", "6_months", "yearly"],
        required: true,
        default: "free_trial",
      },
      startDate: {
        type: Date,
        required: true,
      },
      endDate: {
        type: Date,
        required: true,
      },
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

export const Company = mongoose.model("Company", companySchema);
