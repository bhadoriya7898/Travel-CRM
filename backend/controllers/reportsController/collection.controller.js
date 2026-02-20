import asyncHandler from "express-async-handler";
import { querySchema } from "../../models/Query/query.js";
import { branchSchema } from "../../models/Branch/branch.js";
import { leadSourceSchema } from "../../models/AdminSettings/leadSource.js";

export const getCollectionReports = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  await req.getTenantModel("Branch", branchSchema);
  await req.getTenantModel("LeadSource", leadSourceSchema);
  const { fromDate, toDate } = req.query;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  let collections = [];
  if (req.userAuth.userType === "admin") {
    collections = await Query.find({})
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
    collections = await Query.find({
      branch,
      $or: [{ user: currentUserId }, { assignTo: currentUserId }],
    })
      .populate({
        path: "branch",
        model: "Branch",
      })
      .lean();
  }

  const collectionsReport = [];
  let total = 0,
    received = 0;

  collections.forEach(({ count, billings, firstName, lastName, branch }) => {
    billings
      .filter((bill) => {
        if (!bill.paymentDate) return false;
        const dt = new Date(bill.paymentDate);
        if (from && dt < from) return false;
        if (to && dt > to) return false;
        return true;
      })
      .forEach((bill) => {
        total += bill.amount || 0;
        received += bill.status === "paid" ? bill.amount : 0;
        collectionsReport.push({
          queryId: count,
          client: `${firstName} ${lastName || ""}`,
          paymentId: bill.paymentId || "N/A",
          transactionId: bill.transactionId || "N/A",
          type: bill.type || "N/A",
          amount: bill.amount || "N/A",
          paymentDate: bill.paymentDate || "N/A",
          status: bill.status || "N/A",
          branch,
        });
      });
  });

  res.json({
    success: true,
    message: "Collections report fetched successfully!",
    collectionsReport,
    amountReport: {
      total,
      received,
      pending: total - received,
    },
  });
});

export const getCollectionReportsByBranch = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  await req.getTenantModel("Branch", branchSchema);
  await req.getTenantModel("LeadSource", leadSourceSchema);
  const { fromDate, toDate } = req.query;
  const { branchId } = req.params;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  let collections = [];
  if (req.userAuth.userType === "admin") {
    collections = await Query.find({ branch: branchId })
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
    collections = await Query.find({
      branch,
      $or: [{ user: currentUserId }, { assignTo: currentUserId }],
    })
      .populate({
        path: "branch",
        model: "Branch",
      })
      .lean();
  }

  const collectionsReport = [];
  let total = 0,
    received = 0;

  collections.forEach(({ count, billings, firstName, lastName, branch }) => {
    billings
      .filter((bill) => {
        if (!bill.paymentDate) return false;
        const dt = new Date(bill.paymentDate);
        if (from && dt < from) return false;
        if (to && dt > to) return false;
        return true;
      })
      .forEach((bill) => {
        total += bill.amount || 0;
        received += bill.status === "paid" ? bill.amount : 0;
        collectionsReport.push({
          queryId: count,
          client: `${firstName} ${lastName || ""}`,
          paymentId: bill.paymentId || "N/A",
          transactionId: bill.transactionId || "N/A",
          type: bill.type || "N/A",
          amount: bill.amount || "N/A",
          paymentDate: bill.paymentDate || "N/A",
          status: bill.status || "N/A",
          branch,
        });
      });
  });

  res.json({
    success: true,
    message: "Collections report fetched successfully!",
    collectionsReport,
    amountReport: {
      total,
      received,
      pending: total - received,
    },
  });
});
