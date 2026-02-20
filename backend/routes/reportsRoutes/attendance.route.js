import express from "express";
import { getAttendances } from "../../controllers/reportsController/attendance.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const attendanceRouter = express.Router();

attendanceRouter.get("/get", isLoggedIn, tenantResolver, getAttendances);
