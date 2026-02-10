import mongoose, { Schema } from "mongoose";

const transferSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    transferDetails: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    price: [
      {
        fromDate: {
          type: String,
          required: true,
        },
        toDate: {
          type: String,
          required: true,
        },
        type: {
          type: String,
          enum: ["SIC", "PVT"],
          required: true,
        },
        adultRate: {
          type: Number,
        },
        childRate: {
          type: Number,
        },
        vehicleCost: {
          type: Number,
        },
        capacity: {
          type: Number,
        },
      },
    ],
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

export const Transfer = mongoose.model("Transfer", transferSchema);

export { transferSchema };
