import asyncHandler from "express-async-handler";
import { querySchema } from "../../models/Query/query.js";
import { branchSchema } from "../../models/Branch/branch.js";
import { checkNumber } from "../../utils/utils.js";

export const getNotesReport = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const { fromDate, toDate } = req.query;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  const queries = await Query.find({}).populate({
    path: "branch",
    model: "Branch",
  });
  const branches = await Branch.find({});
  const notesReport = branches.map((br) => ({ branch: br._id, reports: [] }));

  queries
    .filter(({ createdAt, notes }) => {
      if (notes && notes.length === 0) return false;
      if (!createdAt) return true;
      const dt = new Date(createdAt);
      if (from && dt < from) return false;
      if (to && dt > to) return false;
      return true;
    })
    .forEach((query) => {
      const idx = notesReport.findIndex(
        ({ branch }) => branch._id.toString() === query.branch._id.toString()
      );
      notesReport[idx].reports.push({
        queryId: query.count,
        client: `${query.firstName} ${query.lastName}`,
        source: query.leadSource?.name || "Unknown",
        notes: query.notes.map(({ text }) => text).join(","),
        destination: query.destination,
        pax:
          checkNumber(query.adult) +
          checkNumber(query.child) +
          checkNumber(query.infant),
        status: query.status,
        assignTo: query.assignTo,
      });
    });

  res.json({
    success: true,
    message: "Notes report fetched successfully !",
    notesReport,
  });
});
