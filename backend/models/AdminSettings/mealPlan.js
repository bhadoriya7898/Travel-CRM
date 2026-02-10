import mongoose, { Schema } from "mongoose";

const mealPlanSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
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

export const MealPlan = mongoose.model("MealPlan", mealPlanSchema);

export { mealPlanSchema };
