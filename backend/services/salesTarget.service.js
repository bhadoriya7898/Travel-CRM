// import { SalesTarget } from "../models/SalesTarget/salesTarget.js";
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const getCurrentYearAndMonth = () => {
  const now = new Date();
  return { year: now.getFullYear().toString(), month: MONTHS[now.getMonth()] };
};

export const updateSalesTargetOnQueryAdded = async (userIds, SalesTarget) => {
  try {
    const { year, month } = getCurrentYearAndMonth();
    const targets = await SalesTarget.find({ year, user: { $in: userIds } });
    for (const target of targets) {
      let changed = false;
      target.record = target.record.map((rec) => {
        if (rec.month === month) {
          changed = true;
          return { ...rec, query: rec.query + 1, lost: rec.lost + 1 };
        }
        return rec;
      });
      if (changed) await target.save();
    }
  } catch (e) {
    console.log("SalesTarget query added:", e);
  }
};

export const updateSalesTargetOnConfirmed = async (userIds, query, SalesTarget) => {
  try {
    const { year, month } = getCurrentYearAndMonth();
    const itinerary = query?.proposals?.find((p) => p.confirmed)?.itinerary;
    if (!itinerary || !itinerary.priceDetails) return;

    const revenue = itinerary.priceDetails.finalPrice || 0;
    const profit = itinerary.priceDetails.totalMarkup || 0;

    const targets = await SalesTarget.find({ year, user: { $in: userIds } });
    for (const target of targets) {
      let changed = false;
      target.record = target.record.map((rec) => {
        if (rec.month === month) {
          const newProfit = (rec.profit || 0) + profit;
          const achieved = rec.targetAmount
            ? (newProfit * 100) / rec.targetAmount
            : 0;
          const isAchieved = rec.targetAmount
            ? newProfit >= rec.targetAmount
            : false;

          changed = true;
          return {
            ...rec,
            confirmed: rec.confirmed + 1,
            lost: Math.max(rec.lost - 1, 0),
            revenue: (rec.revenue || 0) + revenue,
            profit: newProfit,
            achieved,
          };
        }
        return rec;
      });
      if (changed) await target.save();
    }
  } catch (e) {
    console.log("SalesTarget confirmed:", e);
  }
};

export const updateSalesTargetOnFollowup = async (userIds, SalesTarget) => {
  try {
    const { year, month } = getCurrentYearAndMonth();
    const targets = await SalesTarget.find({ year, user: { $in: userIds } });
    for (const target of targets) {
      let changed = false;
      target.record = target.record.map((rec) => {
        if (rec.month === month) {
          changed = true;
          return { ...rec, followup: rec.followup + 1 };
        }
        return rec;
      });
      if (changed) await target.save();
    }
  } catch (e) {
    console.log("SalesTarget followup:", e);
  }
};
