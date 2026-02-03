import mongoose, { Schema } from "mongoose";

export const destinationSchema = new Schema(
  {
    name: {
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

export const Destination = mongoose.model("Destination", destinationSchema);
