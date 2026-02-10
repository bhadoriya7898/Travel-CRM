import mongoose, { Schema } from "mongoose";

const activitySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    activityDetails: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    price: {
      type: [
        {
          fromDate: {
            type: String,
            required: true,
          },
          toDate: {
            type: String,
            required: true,
          },
          adultRate: {
            type: Number,
            required: true,
          },
          childRate: {
            type: Number,
            required: true,
          },
        },
      ],
      default: [],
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
    supplier: {
      type: mongoose.Types.ObjectId,
      ref: "Supplier",
      // required: true,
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

export const Activity = mongoose.model("Activity", activitySchema);

export { activitySchema };
