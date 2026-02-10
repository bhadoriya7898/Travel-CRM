import mongoose, { Schema } from "mongoose";

export const weatherSettingSchema = new Schema(
  {
    city1: {
      type: String,
    },
    city2: {
      type: String,
    },
    city3: {
      type: String,
    },
    city4: {
      type: String,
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

export const WeatherSetting = mongoose.model(
  "WeatherSetting",
  weatherSettingSchema
);


