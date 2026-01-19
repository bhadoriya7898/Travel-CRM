import mongoose, { Schema } from "mongoose";

const notificationSubsSchema = new Schema(
  {
    subscriptionObject: {
      type: {},
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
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

export const NotificationSubscription = mongoose.model(
  "NotificationSubscription",
  notificationSubsSchema
);
