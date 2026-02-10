import mongoose, { Schema } from "mongoose";

const currencySchema = new Schema(
  {
    name: {
      type: String,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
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

export const Currency = mongoose.model("Currency", currencySchema);

export { currencySchema };
