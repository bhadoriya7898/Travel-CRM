import asyncHandler from "express-async-handler";
import { querySchema } from "../../models/Query/query.js";
import { userSchema } from "../../models/User/user.js";
import { branchSchema } from "../../models/Branch/branch.js";
import { itinerarySchema } from "../../models/Itinerary/itinerary.js";

export const getMisReport = asyncHandler(async (req, res) => {
  const Query = await req.getTenantModel("Query", querySchema);
  await req.getTenantModel("User", userSchema);
  await req.getTenantModel("Branch", branchSchema);
  await req.getTenantModel("Itinerary", itinerarySchema);
  const { fromDate, toDate } = req.query;
  let from = fromDate ? new Date(fromDate) : null;
  let to = toDate ? new Date(toDate) : null;
  if (to) to.setHours(23, 59, 59, 999);

  const confirmedQueries = await Query.find({ status: "confirmed" })
    .populate({
      path: "user",
      model: "User",
    })
    .populate({
      path: "assignTo",
      model: "User",
    })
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
  const misReport = confirmedQueries
    .filter((query) => {
      if (!query.createdAt) return false;
      const dt = new Date(query.createdAt);
      if (from && dt < from) return false;
      if (to && dt > to) return false;
      return true;
    })
    .map((query) => {
      const itinerary = query.proposals.find(
        ({ confirmed }) => confirmed
      )?.itinerary;
      const pricingData = {
        flight: 0,
        accommodation: 0,
        activity: 0,
        transport: 0,
        insurance: 0,
      };
      let supplierCost = 0;
      itinerary?.pricing.forEach((priceObj) => {
        pricingData[priceObj.category] =
          priceObj?.itemList?.length > 0 ? priceObj?.price?.total : 0;
        supplierCost +=
          priceObj?.itemList?.length > 0 ? priceObj?.price?.totalNet : 0;
      });
      const report = {
        sr: query.count,
        bookedBy:
          query.assignTo?.length > 0
            ? `${query.assignTo[0].firstName} ${
                query.assignTo[0].lastName || ""
              }`
            : query.user
            ? `${query.user.firstName} ${query.user.lastName || ""}`
            : "N/A",
        email: query.email,
        mobile: query.mobile,
        bookingDate: query.fromDate,
        client: `${query.firstName} ${query.lastName}`,
        destination: query.destination,
        numberOfPax:
          (query.adult || 0) + (query.child || 0) + (query.infant || 0),
        sellingCost: itinerary?.priceDetails?.totalPrice || "Check Itinerary",
        flightCost: pricingData.flight,
        hotelCost: pricingData.accommodation,
        activityCost: pricingData.activity,
        visaCost: pricingData.insurance,
        transport: pricingData.transport,
        buyingCost: supplierCost || "Check Itinerary",
        grossProfit: itinerary?.priceDetails?.totalPrice - supplierCost,
        totalTax: itinerary?.priceDetails?.totalTax,
        totalDiscount: itinerary?.priceDetails?.totalDiscount,
        branch: query.branch,
      };
      return report;
    });
  res.json({
    success: true,
    message: "MIS report fetched successfully !",
    misReport,
  });
});
