import asyncHandler from "express-async-handler";
import { attendanceSchema } from "../../models/Reports/attendance.js";
import { userSchema } from "../../models/User/user.js";
import { branchSchema } from "../../models/Branch/branch.js";

export const getAttendances = asyncHandler(async (req, res) => {
  const Attendance = await req.getTenantModel("Attendance", attendanceSchema);
  await req.getTenantModel("User", userSchema);
  await req.getTenantModel("Branch", branchSchema);
  const { range } = req.query;
  const now = new Date();
  let startDate, endDate;

  switch (range) {
    case "today":
      startDate = new Date(now.setHours(0, 0, 0, 0));
      endDate = new Date(now.setHours(23, 59, 59, 999));
      break;
    case "last7Days":
      endDate = new Date();
      startDate = new Date();
      startDate.setDate(endDate.getDate() - 6);
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);
      break;
    case "lastMonth":
      startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      endDate = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
      break;
    case "thisMonth":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        0,
        23,
        59,
        59,
        999
      );
      break;
    default:
      startDate = null;
      endDate = null;
  }
  const filter = {};
  if (startDate && endDate) {
    filter.loginTime = { $gte: startDate, $lte: endDate };
    if (req.userAuth.userType === "employee") {
      filter.branch = req.userAuth.branch;
      filter.user = req.userAuth._id;
    }
  }

  const attendances = await Attendance.find(filter).populate({
    path: "user",
    model: "User",
    select: "firstName lastName userType branch",
    populate: {
      path: "branch",
      model: "Branch",
    },
  });

  const attendanceReports = [];
  const attendanceMap = new Map();

  attendances.forEach((att) => {
    const userId = att.user?._id?.toString();
    if (attendanceMap.has(userId)) {
      attendanceMap.set(userId, [...attendanceMap.get(userId), att]);
    } else {
      attendanceMap.set(userId, [att]);
    }
  });
  attendanceMap.forEach((atts, key) => {
    const workingHours = atts.reduce((sum, s) => {
      if (s.logoutTime) {
        return sum + (s.logoutTime - s.loginTime) / (1000 * 60 * 60);
      }
      return sum;
    }, 0);

    const sortedAtts = [...atts].sort((a, b) => a.loginTime - b.loginTime);
    const firstLoginTime = sortedAtts[0]?.loginTime;
    const lastUpdate = sortedAtts[sortedAtts.length - 1]?.logoutTime || null;

    attendanceReports.push({
      name: `${atts[0].user.firstName} ${atts[0].user?.lastName || ""}`,
      firstLoginTime,
      sessions: atts.length,
      lastUpdate,
      workingHours,
      branch: atts[0].user?.branch || null,
      type: "normal",
    });
  });
  res.json({
    success: true,
    message: "Attendances fetch successfully !",
    attendanceReports,
  });
});
