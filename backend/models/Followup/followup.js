import mongoose, { Schema } from "mongoose";

export const followupSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["task", "call", "meeting"],
      required: true,
    },
    description: {
      type: String,
    },
    reminderDate: {
      type: String,
    },
    time: {
      type: String,
    },
    dateTime: {
      type: Date,
      required: true,
    },
    reminder: {
      type: Boolean,
      default: false,
    },
    assignTo: {
      type: mongoose.Types.ObjectId,
      required: true,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    confirmed: {
      type: Boolean,
      default: false,
    },
    query: {
      type: mongoose.Types.ObjectId,
      ref: "Query",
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

export const Followup = mongoose.model("Followup", followupSchema);
