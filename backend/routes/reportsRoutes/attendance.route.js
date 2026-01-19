import express from "express";
import { getAttendances } from "../../controllers/reportsController/attendance.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";

export const attendanceRouter = express.Router();

attendanceRouter.get("/get", isLoggedIn, getAttendances);
