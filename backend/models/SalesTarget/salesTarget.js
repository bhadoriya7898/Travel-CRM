import mongoose, { Schema } from "mongoose";

const targetSchema = new Schema({
  month: {
    type: String,
    enum: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    required: true,
  },
  targetAmount: {
    type: Number,
    required: true,
  },
  query: {
    type: Number,
    default: 0,
  },
  confirmed: {
    type: Number,
    default: 0,
  },
  followup: {
    type: Number,
    default: 0,
  },
  lost: {
    type: Number,
    default: 0,
  },
  revenue: {
    type: Number,
    default: 0,
  },
  profit: {
    type: Number,
    default: 0,
  },
  achieved: {
    type: Number,
    default: 0,
  },
  incentive: {
    type: Number,
    default: 0,
  },
});

export const salesTargetSchema = new Schema(
  {
    year: {
      type: String,
      required: true,
    },
    record: {
      type: [targetSchema],
      default: [],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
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

export const SalesTarget = mongoose.model("SalesTarget", salesTargetSchema);
