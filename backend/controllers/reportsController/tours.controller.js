import asyncHandler from "express-async-handler";
import { querySchema } from "../../models/Query/query.js";
import { branchSchema } from "../../models/Branch/branch.js";
import { itinerarySchema } from "../../models/Itinerary/itinerary.js";

export const getToursReport = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  await req.getTenantModel("Itinerary", itinerarySchema);
  const { fromDate, toDate } = req.query;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);
  const tours = await Query.find({ status: "confirmed" })
    .populate({
      path: "proposals",
      populate: {
        path: "itinerary",
        model: "Itinerary",
      },
    })
    .populate({
      path: "branch",
      model: "Branch",
    });
  const branches = await Branch.find({});
  const toursReport = branches.map((br) => ({
    branch: br._id,
    stats: { total: 0, completed: 0, upcoming: 0 },
    reports: [],
  }));
  tours
    .filter(({ createdAt }) => {
      if (!createdAt) return true;
      const dt = new Date(createdAt);
      if (from && dt < from) return false;
      if (to && dt > to) return false;
      return true;
    })
    .forEach(({ firstName, lastName, count, proposals, status, branch }) => {
      const proposal = proposals.find(({ confirmed }) => confirmed);
      const idx = toursReport.findIndex(
        ({ branch: brId }) => brId.toString() === branch._id.toString()
      );
      if (proposal && status === "confirmed") {
        toursReport[idx].stats.total += 1;
        toursReport[idx].stats.completed +=
          new Date(proposal.itinerary.endDate) < new Date() ? 1 : 0;
        toursReport[idx].stats.upcoming +=
          new Date(proposal.itinerary.startDate) > new Date() ? 1 : 0;
      }
      toursReport[idx].reports.push({
        queryId: count,
        package: proposal.itinerary,
        client: `${firstName} ${lastName}`,
        status:
          new Date(proposal.itinerary.endDate) < new Date()
            ? "completed"
            : "upcoming",
        assignTo: "N/A",
      });
    });
  res.json({
    success: true,
    message: "Tours report fetched successfully !",
    toursReport,
  });
});
