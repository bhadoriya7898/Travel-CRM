import mongoose, { Schema } from "mongoose";

const packageThemeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      // required: true,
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

export const PackageTheme = mongoose.model("PackageTheme", packageThemeSchema);

export { packageThemeSchema };
