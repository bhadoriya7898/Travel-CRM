import mongoose, { Schema } from "mongoose";

export const attendanceSchema = new Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    loginTime: { type: Date, required: true },
    logoutTime: { type: Date },
    sessionType: { type: String, default: "normal" },
    lastUpdate: { type: Date, default: Date.now },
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

export const Attendance = mongoose.model("Attendance", attendanceSchema);
