import mongoose, { Schema } from "mongoose";

export const assignmentCounterSchema = new Schema(
  {
    branch: { type: mongoose.Types.ObjectId, ref: "Branch", required: true },
    role: { type: mongoose.Types.ObjectId, ref: "Role", required: true },
    counter: { type: Number, default: 0 },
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

export const AssignmentCounter = mongoose.model(
  "AssignmentCounter",
  assignmentCounterSchema
);
