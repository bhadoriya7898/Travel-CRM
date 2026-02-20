import asyncHandler from "express-async-handler";
import dayjs from "dayjs";
import { querySchema } from "../../models/Query/query.js";
import { leadSourceSchema } from "../../models/AdminSettings/leadSource.js";

export const getProfitLossData = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  await req.getTenantModel("LeadSource", leadSourceSchema);
  const { fromDate, toDate } = req.query;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  let queries = [];
  if (req.userAuth.userType === "admin") {
    console.log("Fetching all queries for admin branch");
    queries = await Query.find({})
      .populate({
        path: "leadSource",
        model: "LeadSource",
      })
      .lean();
  } else {
    const branch = req?.userAuth.branch;
    if (!branch) {
      throw new Error("Branch is required !");
    }
    const currentUserId = req.userAuth._id;
    queries = await Query.find({
      branch,
      $or: [{ user: currentUserId }, { assignTo: currentUserId }],
    })
      .populate({
        path: "leadSource",
        model: "LeadSource",
      })
      .lean();
  }

  const today = dayjs().startOf("day");

  const profitQueries = [];
  const lossQueries = [];

  let totalProfitAmount = 0;
  let totalLossAmount = 0;
  queries
    .filter(({ createdAt }) => {
      if (!createdAt) return true;
      const dt = new Date(createdAt);
      if (from && dt < from) return false;
      if (to && dt > to) return false;
      return true;
    })
    .forEach((query) => {
      const fromDate = dayjs(query.fromDate).startOf("day");

      const isConfirmed = query.status === "confirmed";
      const proposal = query.proposals.find(({ confirmed }) => confirmed);
      let buying = 0;
      if (isConfirmed) {
        Object.entries(query.postSalesSupplier).forEach(([key, value]) => {
          if (key !== "_id") {
            value.forEach(({ net }) => {
              buying += net ? net : 0;
            });
          }
        });
      }
      const queryData = {
        count: query.count,
        client: `${query.firstName} ${query.lastName}`,
        source: query.leadSource?.name || "N/A",
        package: proposal ? proposal.itinerary.itineraryName : "N/A",
        destination: query.destination,
        pax: Number(query.adult) + Number(query.child) + Number(query.infant),
        buying: buying.toFixed(2),
        selling: proposal
          ? proposal.itinerary?.priceDetails?.finalPrice?.toFixed(2)
          : 0,
        branch: query.branch,
      };
      queryData.profit = (queryData.selling - queryData.buying).toFixed(2);
      if (isConfirmed) {
        profitQueries.push(queryData);
        totalProfitAmount +=
          (proposal && proposal.itinerary?.priceDetails?.finalPrice) || 0;
      } else {
        if (fromDate.isBefore(today)) {
          lossQueries.push(queryData);
          const proposal = query.proposals.find(({ confirmed }) => confirmed);
          totalLossAmount +=
            (proposal && proposal?.itinerary?.priceDetails?.finalPrice) || 0;
        }
      }
    });

  res.json({
    success: true,
    data: {
      totalProfitAmount: totalProfitAmount.toFixed(2),
      totalLossAmount: totalLossAmount.toFixed(2),
      profitCount: profitQueries.length,
      lossCount: lossQueries.length,
      profitQueries,
      lossQueries,
    },
  });
});

export const getProfitLossDataByBranch = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  await req.getTenantModel("LeadSource", leadSourceSchema);
  const { fromDate, toDate } = req.query;
  const { branchId } = req.params;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  let queries = [];
  if (req.userAuth.userType === "admin") {
    queries = await Query.find({ branch: branchId })
      .populate({
        path: "leadSource",
        model: "LeadSource",
      })
      .lean();
  } else {
    const branch = req?.userAuth.branch;
    if (!branch) {
      throw new Error("Branch is required !");
    }
    const currentUserId = req.userAuth._id;
    queries = await Query.find({
      branch,
      $or: [{ user: currentUserId }, { assignTo: currentUserId }],
    })
      .populate({
        path: "leadSource",
        model: "LeadSource",
      })
      .lean();
  }

  const today = dayjs().startOf("day");

  const profitQueries = [];
  const lossQueries = [];

  let totalProfitAmount = 0;
  let totalLossAmount = 0;
  queries
    .filter(({ createdAt }) => {
      if (!createdAt) return true;
      const dt = new Date(createdAt);
      if (from && dt < from) return false;
      if (to && dt > to) return false;
      return true;
    })
    .forEach((query) => {
      const fromDate = dayjs(query.fromDate).startOf("day");

      const isConfirmed = query.status === "confirmed";
      const proposal = query.proposals.find(({ confirmed }) => confirmed);

      if (!proposal) return;

      let buying = 0;
      if (isConfirmed) {
        Object.entries(query.postSalesSupplier).forEach(([key, value]) => {
          if (key !== "_id") {
            value.forEach(({ net }) => {
              buying += net ? net : 0;
            });
          }
        });
      }
      const queryData = {
        count: query.count,
        client: `${query.firstName} ${query.lastName}`,
        source: query.leadSource?.name || "N/A",
        package: proposal ? proposal.itinerary.itineraryName : "N/A",
        destination: query.destination,
        pax: Number(query.adult) + Number(query.child) + Number(query.infant),
        buying: buying.toFixed(2),
        selling: proposal
          ? proposal.itinerary?.priceDetails?.finalPrice?.toFixed(2)
          : 0,
        branch: query.branch,
      };
      queryData.profit = (queryData.selling - queryData.buying).toFixed(2);
      if (isConfirmed) {
        profitQueries.push(queryData);
        totalProfitAmount +=
          (proposal && proposal.itinerary?.priceDetails?.finalPrice) || 0;
      } else {
        if (fromDate.isBefore(today)) {
          lossQueries.push(queryData);
          const proposal = query.proposals.find(({ confirmed }) => confirmed);
          totalLossAmount +=
            (proposal && proposal?.itinerary?.priceDetails?.finalPrice) || 0;
        }
      }
    });

  res.json({
    success: true,
    data: {
      totalProfitAmount: totalProfitAmount.toFixed(2),
      totalLossAmount: totalLossAmount.toFixed(2),
      profitCount: profitQueries.length,
      lossCount: lossQueries.length,
      profitQueries,
      lossQueries,
    },
  });
});
