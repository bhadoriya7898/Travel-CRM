import asyncHandler from "express-async-handler";
import { Followup } from "../../models/Followup/followup.js";
import { Branch } from "../../models/Branch/branch.js";

export const getFollowupsReports = asyncHandler(async (req, res) => {
  const { fromDate, toDate } = req.query;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  const followups = await Followup.find({}).populate({
    path: "query",
    model: "Query",
    populate: {
      path: "branch",
      model: "Branch",
    },
  });
  const branches = await Branch.find({});
  const reportsByBranch = branches.map((br) => ({
    branch: br._id,
    stats: { scheduled: 0, pending: 0, done: 0 },
    reports: [],
  }));
  followups
    .filter(({ createdAt }) => {
      if (!createdAt) return true;
      const dt = new Date(createdAt);
      if (from && dt < from) return false;
      if (to && dt > to) return false;
      return true;
    })
    .forEach((follow) => {
      const idx = reportsByBranch.findIndex(
        (rep) => rep.branch.toString() === follow?.query?.branch._id.toString()
      );
      if (idx === -1) return;
      reportsByBranch[idx].stats.done += follow.confirmed ? 1 : 0;
      reportsByBranch[idx].stats.scheduled +=
        new Date(follow.reminderDate) > new Date() ? 1 : 0;
      reportsByBranch[idx].stats.pending +=
        new Date(follow.reminderDate) < new Date() ? 1 : 0;
      const report = {
        client: `${follow.query?.firstName} ${follow.query?.lastName}`,
        queryId: follow.query?.count,
        details: follow.description,
        reminder: follow.reminder ? "Yes" : "No",
        status: follow.confirmed ? "Confirmed" : "Not confirmed",
        assigned: "N/A",
        branch: follow.query.branch,
      };
      reportsByBranch[idx].reports.push(report);
    });

  res.json({
    success: true,
    message: "Followups reports fetched successfully !",
    followupReports: reportsByBranch,
  });
});
