import { Followup } from "../../../models/Followup/followup.js";
import { Query } from "../../../models/Query/query.js";
import { User } from "../../../models/User/user.js";
import { scheduleTaskNotification } from "../../../services/notification.service.js";
import { updateSalesTargetOnFollowup } from "../../../services/salesTarget.service.js";
import { formateDateTime } from "../../../utils/utils.js";
import asyncHandler from "express-async-handler";

export const addFollowup = asyncHandler(async (req, res) => {
  const {
    _id,
    type,
    description,
    reminderDate,
    time,
    reminder,
    assignTo,
    confirmed,
  } = req.body;

  if (!_id) {
    throw new Error("Query id is required !");
  }
  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }

  const dateTime = formateDateTime(reminderDate, time);
  if (!dateTime) throw new Error("Reminder date and time is required !");
  const assigneeExist = await User.findById(assignTo);
  if (!assigneeExist) throw new Error("Assignee not exist to add a task");

  const followup = await Followup.create({
    type,
    description,
    reminderDate,
    time,
    reminder,
    user: req.userAuth._id,
    assignTo: assigneeExist._id,
    confirmed,
    dateTime,
    query: query._id,
  });
  if (!followup) {
    throw new Error("Failed to create followup !");
  }

  scheduleTaskNotification(followup);

  query.followups.push(followup._id);

  const assignUsers = query.assignTo;
  const allUserIds = Array.from(new Set([...assignUsers, query.user]));

  await updateSalesTargetOnFollowup(allUserIds);
  await query.save();

  res.status(201).json({
    success: true,
    message: "Followup created successfully !",
    query,
    followup,
  });
});

export const confirmFollowup = asyncHandler(async (req, res) => {
  const { followupId } = req.body;
  if (!followupId) {
    throw new Error("Query id and followup id is required !");
  }

  const followup = await Followup.findByIdAndUpdate(followupId, {
    confirmed: true,
  });

  res.status(201).json({ success: true, message: "Task confirmed", followup });
});
