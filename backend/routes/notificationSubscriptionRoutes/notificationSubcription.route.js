import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { subscribeUserForPushNotification } from "../../controllers/notificationSubscriptionControllers/notificationSubcription.controller.js";

export const notificationSubscriptionRouter = Router();

notificationSubscriptionRouter.post(
  "/subscribe",
  isLoggedIn,
  subscribeUserForPushNotification
);
