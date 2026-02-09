import mongoose, { Schema } from "mongoose";
import { itineraryCoverImage } from "../../utils/defaultImages.js";
import {
  accommodation,
  activity,
  flight,
  insurance,
  transport,
} from "./buildService.js";

export const priceDetailSchema = new Schema({
  totalNet: { type: Number, default: 0 },
  finalPrice: { type: Number, default: 0 },
  totalPrice: { type: Number, default: 0 },
  totalTax: { type: Number, default: 0 },
  totalDiscount: { type: Number, default: 0 },
  totalMarkup: { type: Number, default: 0 },
  totalGross: { type: Number, default: 0 },
  totalPriceWithoutDiscount: { type: Number, default: 0 },
  extraMarkup: { type: Number, default: 0 },
  adultRate: { type: Number, default: 0 },
  childRate: { type: Number, default: 0 },
});

export const packageTermsSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
});

export const buildSchema = new Schema({
  accommodation: {
    type: [accommodation],
    default: [],
  },
  activity: {
    type: [activity],
    default: [],
  },
  transport: {
    type: [transport],
    default: [],
  },
  flight: {
    type: [flight],
    default: [],
  },
  insurance: {
    type: [insurance],
    default: [],
  },
  day: {
    type: String,
  },
  title: {
    type: String,
  },
  description: {
    type: String,
  },
});

export const priceSchema = new Schema({
  category: {
    type: String,
    required: true,
  },
  itemList: {
    type: [mongoose.Types.ObjectId],
    required: true,
    default: [],
  },
  price: {
    type: {},
    default: {},
  },
});

export const itinerarySchema = new Schema(
  {
    itineraryName: {
      type: String,
      required: true,
    },
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      required: true,
    },
    adult: {
      type: Number,
      required: true,
    },
    child: {
      type: Number,
    },
    destination: {
      type: String,
    },
    destinations: {
      type: [String],
      default: [],
    },
    notes: {
      type: String,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    branch: {
      type: mongoose.Types.ObjectId,
      required: true,
    },
    build: { type: [buildSchema], default: [] },
    packageTerms: { type: [packageTermsSchema], default: [] },
    pricing: {
      type: [priceSchema],
      default: [],
    },
    priceDetails: {
      type: priceDetailSchema,
    },
    comments: [],
    coverImage: {
      type: String,
      default: itineraryCoverImage,
    },
    token: {
      type: String,
      default: "",
    },
    duplicateCount: {
      type: Number,
      default: 0,
    },
    linkSharing: {
      type: Boolean,
      default: false,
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

export const Itinerary = mongoose.model("Itinerary", itinerarySchema);
