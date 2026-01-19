import schedule from "node-schedule";
import webpush from "web-push";
import { Followup } from "../models/Followup/followup.js";
import { NotificationSubscription } from "../models/NotificationSubscription/notificationSubscription.js";
import "dotenv/config";

const FRONTEND_URI = process.env.FRONTEND_URI;

export const scheduledJobs = {};

webpush.setVapidDetails(
  "mailto:pratyushshah314@gmail.com",
  "BN-b2xv8WrZ_eXCWOWWKAYec-HScRn_O_zpY1FDJbSIBHEE2zGLY6fYkHBj5w4gkAnCrX6t21D_SRTd0iS5xtRw",
  "VdF9fx74XuelR_hpDLQzFHxeFIWD_Rr3yfykSqynJMs"
);

export async function scheduleAllTasks() {
  const tasks = await Followup.find({
    $or: [
      { dateTime: { $gte: new Date() } },
      { dateTime: { $lt: new Date() } },
    ],
    confirmed: false,
  });
  if (tasks.length === 0) return;
  tasks.forEach(scheduleTaskNotification);
}

export function scheduleTaskNotification(task) {
  if (scheduledJobs[task._id]) {
    scheduledJobs[task._id].cancel();
  }
  if (task.dateTime < new Date()) {
    sendNotification(task, true);
  } else {
    scheduledJobs[task._id] = schedule.scheduleJob(
      new Date(task.dateTime),
      () => sendNotification(task)
    );
  }
}

async function sendNotification(task, overdue) {
  const subscription = await NotificationSubscription.findOne({
    user: task.assignTo,
  });
  if (!subscription) return;

  const payload = JSON.stringify({
    title: overdue
      ? `⏰ Overdue ${task.type.toUpperCase()} Reminder`
      : `${task.type.toUpperCase()} Reminder`,
    body: overdue ? `⚠️ ${task.description}` : task.description,
    actions: [
      {
        action: `${FRONTEND_URI}/queries/queries-details/${task.query}?active=followup`,
        title: "View Query",
      },
    ],
  });

  try {
    await webpush.sendNotification(subscription.subscriptionObject, payload);
  } catch (err) {
    console.error("Push error:", err);
  }
}
