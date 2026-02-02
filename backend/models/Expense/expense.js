import mongoose, { Schema } from "mongoose";

export const expenseSchema = new Schema(
  {
    count: {
      type: Number,
      default: 100000,
    },
    paymentType: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    remark: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Paid", "Pending"],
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

export const Expense = mongoose.model("Expense", expenseSchema);
