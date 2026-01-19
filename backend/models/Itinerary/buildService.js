import { Schema } from "mongoose";

export const accommodation = new Schema({
  supplier: {
    type: {},
    default: null,
  },
  name: {
    type: String,
    required: true,
  },
  category: {
    type: Number,
    required: true,
  },
  roomType: {
    type: String,
    required: true,
  },
  mealPlan: {
    type: String,
    required: true,
  },
  single: {
    type: Number,
    default: 0,
  },
  double: {
    type: Number,
    default: 0,
  },
  triple: {
    type: Number,
    default: 0,
  },
  quad: {
    type: Number,
    default: 0,
  },
  cwb: {
    type: Number,
    default: 0,
  },
  cnb: {
    type: Number,
    default: 0,
  },
  checkInDate: {
    type: String,
    required: true,
  },
  checkInTime: {
    type: String,
    required: true,
  },
  checkOutDate: {
    type: String,
    required: true,
  },
  checkOutTime: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  net: {
    type: Number,
    default: 0,
  },
  markup: {
    type: Number,
    default: 0,
  },
  gross: {
    type: Number,
    default: 0,
  },
  cost: {
    type: Number,
    default: 0,
  },
  price: {
    type: {},
    default: null,
  },
  insertionType: {
    type: String,
    enum: ["auto", "manual"],
    default: "manual",
  },
});

export const activity = new Schema({
  supplier: {
    type: {},
    default: null,
  },
  name: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  start: {
    type: String,
    required: true,
  },
  end: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  net: {
    type: Number,
    default: 0,
  },
  markup: {
    type: Number,
    default: 0,
  },

  gross: {
    type: Number,
    default: 0,
  },

  cost: {
    type: Number,
    default: 0,
  },
  adult: {
    type: Number,
    default: 0,
  },
  child: {
    type: Number,
    default: 0,
  },
  price: {
    type: {},
    default: null,
  },
  insertionType: {
    type: String,
    enum: ["auto", "manual"],
    default: "manual",
  },
});

export const transport = new Schema({
  supplier: {
    type: {},
    default: null,
  },
  type: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  start: {
    type: String,
    required: true,
  },
  end: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  net: {
    type: Number,
    default: 0,
  },
  markup: {
    type: Number,
    default: 0,
  },
  gross: {
    type: Number,
    default: 0,
  },
  cost: {
    type: Number,
    default: 0,
  },
  adult: {
    type: Number,
    default: 0,
  },
  child: {
    type: Number,
    default: 0,
  },
  price: {
    type: {},
    default: null,
  },
  insertionType: {
    type: String,
    enum: ["auto", "manual"],
    default: "manual",
  },
});

export const flight = new Schema({
  flightNumber: {
    type: String,
    required: true,
  },
  supplier: {
    type: {},
    default: null,
  },
  type: {
    type: String,
    required: true,
  },
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  start: {
    type: String,
    required: true,
  },
  end: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  net: {
    type: Number,
    default: 0,
  },
  markup: {
    type: Number,
    default: 0,
  },
  gross: {
    type: Number,
    default: 0,
  },
  cost: {
    type: Number,
    default: 0,
  },
  adult: {
    type: Number,
    default: 0,
  },
  child: {
    type: Number,
    default: 0,
  },
  price: {
    type: {},
    default: null,
  },
});

export const insurance = new Schema({
  name: {
    type: String,
    required: true,
  },
  supplier: {
    type: {},
    default: null,
  },
  date: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  net: {
    type: Number,
    default: 0,
  },
  markup: {
    type: Number,
    default: 0,
  },
  gross: {
    type: Number,
    default: 0,
  },
  cost: {
    type: Number,
    default: 0,
  },
  adult: {
    type: Number,
    default: 0,
  },
  child: {
    type: Number,
    default: 0,
  },
  price: {
    type: {},
    default: null,
  },
  insertionType: {
    type: String,
    enum: ["auto", "manual"],
    default: "manual",
  },
});
