import mongoose, { Schema } from "mongoose";

export const hotelPriceSchema = new Schema({
  fromDate: {
    type: String,
    required: true,
  },
  toDate: {
    type: String,
    required: true,
  },
  roomType: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  mealPlan: {
    type: mongoose.Types.ObjectId,
    required: true,
  },
  single: {
    type: Number,
  },
  double: {
    type: Number,
  },
  triple: {
    type: Number,
  },
  quad: {
    type: Number,
  },
  cwb: {
    type: Number,
  },
  cnb: {
    type: Number,
  },
});

const hotelSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: Number,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    hotelDetails: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      // required: true,
    },
    price: {
      type: [hotelPriceSchema],
      default: [],
    },
    contactPerson: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      required: true,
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
    hotelLink: {
      type: String,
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

export const Hotel = mongoose.model("Hotel", hotelSchema);

export { hotelSchema };
