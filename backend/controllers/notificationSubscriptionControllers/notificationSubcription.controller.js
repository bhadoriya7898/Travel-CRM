import asyncHandler from "express-async-handler";
import { User } from "../../models/User/user.js";
import { NotificationSubscription } from "../../models/NotificationSubscription/notificationSubscription.js";

export const subscribeUserForPushNotification = asyncHandler(
  async (req, res) => {
    const { subscriptionObject } = req.body;
    if (!subscriptionObject) throw new Error("Subscription object not found !");

    const user = await User.findById(req.userAuth._id);
    if (!user) throw new Error("User not found !");

    const notificationSubcription =
      await NotificationSubscription.findOneAndUpdate(
        { user: user._id },
        {
          $set: {
            subscriptionObject,
            branch: user.branch || null,
          },
        },
        { upsert: true, new: true }
      );

    if (!notificationSubcription)
      throw new Error("Failed to create subscription object");
    res.status(201).json({
      success: true,
      message: "Notification subscription created successfully !",
      notificationSubcription,
    });
  }
);
