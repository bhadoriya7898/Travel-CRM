import asyncHandler from "express-async-handler";
// import { Branch } from "../../models/Branch/branch.js";
// import { Query } from "../../models/Query/query.js";
// import { Expense } from "../../models/Expense/expense.js";
// import { WeatherSetting } from "../../models/AdminSettings/weatherSetting.js";

import { branchSchema } from "../../models/Branch/branch.js";
import { querySchema } from "../../models/Query/query.js";
import { expenseSchema } from "../../models/Expense/expense.js";
import { weatherSettingSchema } from "../../models/AdminSettings/weatherSetting.js";
import { userSchema } from "../../models/User/user.js";
import { roleSchema } from "../../models/Role/role.js";
import { leadSourceSchema } from "../../models/AdminSettings/leadSource.js";
import { followupSchema } from "../../models/Followup/followup.js";
import { Company } from "../../models/Company/company.js";

import {
  buildServiceKeys,
  getMonthName,
  getSearchQueryByModel,
  isCurrentMonth,
  isCurrentYear,
} from "../../utils/utils.js";

export const getDashboardData = asyncHandler(async (req, res) => {
  let { branch } = req.query;
  if (!branch) {
    branch = req.userAuth.branch;
  }
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Query = await req.getTenantModel("Query", querySchema);
  const Expense = await req.getTenantModel("Expense", expenseSchema);
  const WeatherSetting = await req.getTenantModel("WeatherSetting", weatherSettingSchema);
  const User = await req.getTenantModel("User", userSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const Followup = await req.getTenantModel("Followup", followupSchema);

  const branchExist = await Branch.findById(branch);
  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }
  const weatherSettings = await WeatherSetting.findOne({ branch });
  const expenses = await Expense.find({ branch });
  console.log("Dashboard: DB URI:", req?.tenant?.dbUri);
  console.log("Dashboard: Branch ID:", branch);

  let subscription = null;
  if (req.userAuth?.userType !== "superAdmin" && req.userAuth?.company) {
    const companyData = await Company.findById(req.userAuth.company).select("subscription");
    if (companyData) {
      subscription = companyData.subscription;
    }
  }

  const queries = await Query.find({ branch }).sort({ createdAt: -1 });
  if (queries.length === 0) {
    return res
      .status(404)
      .json({ success: true, message: `No queries in ${branchExist.name}`, subscription });
  }
  const { queryChart, queryStats } = getQueryStatesAndChart(queries);
  const followups = getTasksFollowups(queries);
  const paymentCollection = getPaymentCollection(queries);
  const queriesByStatus = getQueriesByStatus(queries);
  const todayTours = getTodayTours(queries);
  const topDestinations = getTopDestinations(queries);
  const salesRep = getSalesReps(queries);
  const topLeadSources = getTopLeadSources(queries);
  const finances = getFinanceReport(queries, expenses);

  res.json({
    success: true,
    message: "Dashboard data fetched successfully !",
    queryChart,
    queryStats,
    followups: followups.slice(0, 5),
    paymentCollection: paymentCollection.slice(0, 5),
    queriesByStatus,
    todayTours: todayTours.slice(0, 5),
    topDestinations: topDestinations.slice(0, 5),
    salesRep: salesRep.slice(0, 5),
    topLeadSources: topLeadSources.slice(0, 5),
    finances,
    weatherSettings,
    subscription,
  });
});

// CORRECTED IMPLEMENTATION: Fetch from Queries (like Dashboard)
export const getDueFollowups = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);

  const todayStr = new Date().toISOString().split("T")[0]; 
  
  // Fetch Queries with populated followups
  const queries = await Query.find({ 
    $or: [
        { assignTo: req.userAuth._id },
        { user: req.userAuth._id }
    ]
  })
  .sort({ createdAt: -1 })
  .populate("followups"); 

  let dueTasks = [];
  
  queries.forEach(query => {
      if (!query.followups || !Array.isArray(query.followups)) return;

      query.followups.forEach(task => {
          // Check Date
          let isDateMatch = false;
          if (task.reminderDate === todayStr) isDateMatch = true;
          else {
              const tDate = new Date(task.reminderDate);
              if (!isNaN(tDate.getTime())) {
                  isDateMatch = tDate.toISOString().split("T")[0] === todayStr;
              }
          }

          if (isDateMatch && !task.confirmed) {
             dueTasks.push({
                 _id: task._id,
                 description: task.description,
                 time: task.time,
                 reminderDate: task.reminderDate,
                 queryId: query._id,
                 clientName: `${query.firstName} ${query.lastName}`
             });
          }
      });
  });

  res.json({
    success: true,
    message: "Due followups fetched successfully",
    followups: dueTasks,
  });
});

import { itinerarySchema } from "../../models/Itinerary/itinerary.js";
import { agentSchema } from "../../models/Agent/agent.js";
import { clientSchema } from "../../models/Client/client.js";
import { corporateSchema } from "../../models/Corporate/corporate.js";

export const dashboardSearch = asyncHandler(async (req, res) => {
  let { source, searchTerm, branch } = req.query;
  if (!searchTerm) throw new Error("Search term is not provided!");
  if (!source) source = "all";

  const Query = await req.getTenantModel("Query", querySchema);
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Client = await req.getTenantModel("Client", clientSchema);
  const Corporate = await req.getTenantModel("Corporate", corporateSchema);

  const SEARCH_MAP = {
    query: { query: Query },
    itinerary: { itinerary: Itinerary },
    agent: { agent: Agent },
    client: { client: Client },
    corporate: { corporate: Corporate },
    all: {
      query: Query,
      itinerary: Itinerary,
      agent: Agent,
      client: Client,
      corporate: Corporate,
    },
  };

  const resultsObject = {};

  if (!SEARCH_MAP[source]) {
      throw new Error("Invalid search source!");
  }

  const entries = Object.entries(SEARCH_MAP[source]);

  await Promise.all(
    entries.map(async ([key, Model]) => {
      try {
        const notNumber = isNaN(searchTerm);
        const query = getSearchQueryByModel(key, searchTerm, notNumber);
        
        if (branch) {
          query.branch = branch;
        }

        const result = await Model.find(query).limit(5);
        resultsObject[key] = result;
      } catch (error) {
        console.error(`Error in ${key}:`, error.message);
        resultsObject[key] = [];
      }
    })
  );

  res.json({
    success: true,
    message: "Search results",
    results: resultsObject,
  });
});

const getTopDestinations = (queries) => {
  const destinationsCount = {};
  queries.forEach(({ destination }) => {
    const dest = destination.toLowerCase();
    if (destinationsCount[dest]) {
      destinationsCount[dest] += 1;
    } else {
      destinationsCount[dest] = 1;
    }
  });

  return Object.entries(destinationsCount)
    .map(([key, value]) => ({ destination: key, count: value }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
};

const getQueryStatesAndChart = (queries) => {
  const queryStats = {
    todaysQueries: 0,
    totalQueries: queries.length,
    proposalSent: 0,
    totalProposalConfirmed: 0,
    totalQueryConfirmed: 0,
    totalQueryLost: 0,
  };
  const queryChart = {
    jan: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    feb: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    mar: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    apr: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    may: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    jun: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    jul: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    aug: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    sep: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    oct: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    nov: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
    dec: {
      confirmedQueries: 0,
      notConfirmedQueries: 0,
    },
  };
  queries.forEach((query) => {
    const date = new Date(query.createdAt);
    const today = new Date().toDateString();
    const monthName = getMonthName(date.getMonth());
    if (monthName === "N/A") {
      throw new Error("Invalid month !");
    }
    if (query.status === "confirmed") {
      queryChart[monthName].confirmedQueries += 1;
      queryStats.totalQueryConfirmed += 1;
    } else {
      queryChart[monthName].notConfirmedQueries += 1;
    }
    if (date.toDateString() === today) {
      queryStats.todaysQueries += 1;
    }
    if (query.proposals.length > 0) {
      queryStats.proposalSent += 1;
      const confirmed = query.proposals.find(({ confirmed }) => confirmed);
      queryStats.totalProposalConfirmed += confirmed ? 1 : 0;
    }
  });
  return {
    queryStats: {
      ...queryStats,
      totalQueryLost: queryStats.totalQueries - queryStats.totalQueryConfirmed,
    },
    queryChart,
  };
};

const getTasksFollowups = (queries) => {
  let followupsArr = [];
  queries.forEach(
    (query) =>
      (followupsArr = [
        ...followupsArr,
        ...query.followups
          .filter(({ reminderDate }) => new Date(reminderDate) >= new Date())
          .map((followup) => ({
            ...followup,
            count: query.count,
          })),
      ])
  );
  return followupsArr;
};

const getPaymentCollection = (queries) => {
  const paymentCollection = [];
  queries.forEach((query) =>
    query.billings?.forEach(({ amount, status }) => {
      if (amount) {
        paymentCollection.push({
          queryId: query.count,
          amount,
          status,
        });
      }
    })
  );
  return paymentCollection;
};

const getQueriesByStatus = (queries) => {
  const totalQueries = queries.length;
  const queriesByStatus = {
    new: 0,
    active: 0,
    no_connect: 0,
    hot_lead: 0,
    proposal_sent: 0,
    follow_up: 0,
    confirmed: 0,
    cancelled: 0,
    invalid: 0,
    future_plan: 0,
  };
  queries.forEach((query) => (queriesByStatus[query.status] += 1));
  Object.keys(queriesByStatus).forEach((key) => {
    queriesByStatus[key] = (queriesByStatus[key] * 100) / totalQueries;
  });
  return queriesByStatus;
};

const getTodayTours = (queries) => {
  const todayTours = [];
  queries.forEach((query) => {
    const startDate = new Date(query.fromDate).toDateString();
    const today = new Date().toDateString();
    if (startDate === today) {
      const proposalFound = query.proposals.find((prop) => prop.confirmed);
      if (!proposalFound) return;
      todayTours.push({
        queryId: query.count,
        package: proposalFound.itinerary.itineraryName,
        client: `${query.firstName} ${query.lastName}`,
        status: query.status,
      });
    }
  });
  return todayTours;
};

const getSalesReps = (queries) => {
  const salesRep = {};
  queries.forEach(({ assignTo, status }) => {
    if (!Array.isArray(assignTo) || assignTo.length === 0) return;
    const confirmed = status === "confirmed" ? 1 : 0;
    assignTo.forEach(({ _id, firstName, lastName }) => {
      if (salesRep[_id]) {
        salesRep[_id].assigned += 1;
        salesRep[_id].confirmed += confirmed;
      } else {
        salesRep[_id] = {
          name: `${firstName} ${lastName}`,
          assigned: 0,
          confirmed: 0,
        };
      }
    });
  });
  return Object.entries(salesRep).map(([key, value]) => ({
    name: value.name,
    assigned: value.assigned,
    confirmed: value.confirmed,
  }));
};

const getTopLeadSources = (queries) => {
  const topLeadSources = {};
  queries.forEach(({ leadSource, status }) => {
    const confirmed = status === "confirmed" ? 1 : 0;
    if (topLeadSources[leadSource._id]) {
      topLeadSources[leadSource._id].confirmed += confirmed;
      topLeadSources[leadSource._id].totalQueries += 1;
    } else {
      topLeadSources[leadSource._id] = {
        name: leadSource.name,
        confirmed: 0,
        totalQueries: 0,
      };
    }
  });
  return Object.entries(topLeadSources)
    .map(([_, value]) => value)
    .sort((a, b) => b.totalQueries - a.totalQueries);
};

const getFinanceReport = (queries, expenses) => {
  const finances = {
    sales: 0,
    collection: 0,
    totalPendingCollection: 0,
    totalSupplierPending: 0,
    expenses: 0,
    yearSales: 0,
    yearCollection: 0,
  };
  queries.forEach(({ createdAt, proposals, billings, postSalesSupplier }) => {
    const confirmedProposal = proposals.find(({ confirmed }) => confirmed);
    const currMonth = isCurrentMonth(createdAt);
    const currYear = isCurrentYear(createdAt);
    if (confirmedProposal) {
      finances.sales += currMonth
        ? confirmedProposal.itinerary?.priceDetails?.finalPrice || 0
        : 0;
      finances.yearSales += currYear
        ? confirmedProposal.itinerary?.priceDetails?.finalPrice || 0
        : 0;

      billings.forEach(({ amount, status }) => {
        if (currMonth && status === "paid") {
          finances.collection += amount || 0;
        }
        if (currYear && status === "paid") {
          finances.yearCollection += amount || 0;
        }
      });
      postSalesSupplier &&
        Object.entries(postSalesSupplier).forEach(([key, values]) => {
          if (!(key in buildServiceKeys)) return;
          values.forEach((value) => {
            if (value.status !== "complete" && currMonth) {
              if (
                typeof value.net === "number" &&
                typeof value?.payment === "number"
              ) {
                finances.totalSupplierPending +=
                  (value.net || 0) - (value.payment || 0);
              }
            }
          });
        });
    }
  });
  expenses.forEach(({ createdAt, amount }) => {
    if (isCurrentMonth(createdAt)) {
      finances.expenses += amount;
    }
  });
  finances.totalPendingCollection = finances.sales - finances.collection;
  return finances;
};
