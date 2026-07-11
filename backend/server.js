import cors from "cors";
import { config } from "dotenv";
import express from "express";
import path from "path";
import connectDB from "./config/database.js";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { activityRouter } from "./routes/adminSettingsRoutes/activity.route.js";
import { currencyRouter } from "./routes/adminSettingsRoutes/currency.route.js";
import { dayItineraryRouter } from "./routes/adminSettingsRoutes/dayItinerary.route.js";
import { destinationRouter } from "./routes/adminSettingsRoutes/destination.route.js";
import { hotelRouter } from "./routes/adminSettingsRoutes/hotel.route.js";
import { leadSourceRouter } from "./routes/adminSettingsRoutes/leadSource.route.js";
import { mailSettingRouter } from "./routes/adminSettingsRoutes/mailSetting.route.js";
import { mealPlanRouter } from "./routes/adminSettingsRoutes/mealPlan.route.js";
import { packageThemeRouter } from "./routes/adminSettingsRoutes/packageTheme.route.js";
import { roomTypesRouter } from "./routes/adminSettingsRoutes/roomType.route.js";
import { supplierRouter } from "./routes/adminSettingsRoutes/supplier.route.js";
import { transferRouter } from "./routes/adminSettingsRoutes/transfer.route.js";
import { weatherSettingRouter } from "./routes/adminSettingsRoutes/weatherSetting.route.js";
import { companyRouter } from "./routes/companyRoutes/company.route.js";
import { agentRouter } from "./routes/agentRoutes/agent.route.js";
import { apiTokenRouter } from "./routes/apiTokenRoutes/apiToken.route.js";
import { branchRouter } from "./routes/branchRoutes/branch.route.js";
import { clientRouter } from "./routes/clientRoutes/client.route.js";
import { corporateRouter } from "./routes/corporateRoutes/corporate.route.js";
import { defaultSettingsRouter } from "./routes/defaultSettingsRoute/defaultSettings.route.js";
import { expenseRouter } from "./routes/expenseRoutes/expense.route.js";
import { inclusionExclusionRouter } from "./routes/inclusionExclusionRoute/inclusionExclusion.route.js";
import { itineraryRouter } from "./routes/itineraryRoutes/itinerary.route.js";
import { organisationSettingsRouter } from "./routes/organisationSettingsRoute/organisationSettings.route.js";
import { queryRouter } from "./routes/queryRoutes/query.route.js";
import { attendanceRouter } from "./routes/reportsRoutes/attendance.route.js";
import { collectionRouter } from "./routes/reportsRoutes/collection.route.js";
import { followupReportRouter } from "./routes/reportsRoutes/followup.route.js";
import { misRouter } from "./routes/reportsRoutes/mis.route.js";
import { notesRouter } from "./routes/reportsRoutes/notes.route.js";
import { toursRouter } from "./routes/reportsRoutes/tours.route.js";
import { roleRouter } from "./routes/roleRoutes/role.route.js";
import { userRouter } from "./routes/userRoutes/user.route.js";
import { authRouter } from "./routes/auth/auth.routes.js";

import { additionalFeaturesRouter } from "./routes/adminSettingsRoutes/additionalFeatures.route.js";
import { salesTargetRouter } from "./routes/adminSettingsRoutes/salesTarget.route.js";
import { dashBoardRouter } from "./routes/dashboardRoutes/dashBoard.routes.js";
import { notificationSubscriptionRouter } from "./routes/notificationSubscriptionRoutes/notificationSubcription.route.js";
import { paymentLinkRouter } from "./routes/paymentLinkRoutes/paymentLink.route.js";
import { pixabayRouter } from "./routes/pixabayRoutes/pixabay.route.js";
import { profitLossRouter } from "./routes/reportsRoutes/profitLoss.route.js";
import { scheduleAllTasks } from "./services/notification.service.js";
import { razorpayWebhookHandler } from "./webhooks/razorpay.webhook.js";
import { buildRouter } from "./routes/itineraryRoutes/build.routes.js";
import { priceRouter } from "./routes/itineraryRoutes/price.routes.js";
import { proposalItineraryRouter } from "./routes/queryRoutes/proposalRoutes/proposal.itinerary.route.js";
import { proposalBuildRouter } from "./routes/queryRoutes/proposalRoutes/proposal.build.route.js";
import { proposalPriceRouter } from "./routes/queryRoutes/proposalRoutes/proposal.price.route.js";
import { billingRouter } from "./routes/queryRoutes/billingRoutes/billing.route.js";
import { proposalRouter } from "./routes/queryRoutes/proposalRoutes/proposal.route.js";
import { queryFollowupRouter } from "./routes/queryRoutes/followupRoutes/followup.route.js";
import { guestRouter } from "./routes/queryRoutes/guestRoutes/guest.route.js";
import { voucherRouter } from "./routes/queryRoutes/voucherRoutes/voucher.route.js";
import { querySupplierRouter } from "./routes/queryRoutes/supplierRoutes/supplier.routes.js";
import { taxRouter } from "./routes/adminSettingsRoutes/tax.route.js";
import { emailTemplateRouter } from "./routes/adminSettingsRoutes/emailTemplate.route.js";

//! Get Express Server
const app = express();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://travelcrmb2c.netlify.app",
    "https://travel-crm-nine.vercel.app",
    "https://crm.itsunicorntech.com",
  ],
  methods: "GET,PUT,PATCH,POST,DELETE",
  credentials: true,
};

//! Load Env Variables
config();

//! Connect To DB
connectDB();

//! WEBHOOK Route :
app.post(
  "/api/v1/payments/webhook",
  express.raw({ type: "application/json" }),
  razorpayWebhookHandler
);

//! Setup Cors
app.use(cors(corsOptions));

//! Setup Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

//! Setup Routes

//? PIXABAY Routes:
app.use("/api/v1/pixabay", pixabayRouter);

//? Settings Routes :
app.use("/api/v1/users", userRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/companies", companyRouter);
app.use("/api/v1/branches", branchRouter);
app.use("/api/v1/api-token", apiTokenRouter);
app.use("/api/v1/roles", roleRouter);
app.use("/api/v1/organisation-settings", organisationSettingsRouter);
app.use("/api/v1/default-settings", defaultSettingsRouter);
app.use("/api/v1/inclusion-exclusion", inclusionExclusionRouter);
app.use("/api/v1/admin-settings/supplier", supplierRouter);
app.use("/api/v1/admin-settings/sales-target", salesTargetRouter);
app.use("/api/v1/admin-settings/additional-features", additionalFeaturesRouter);
app.use("/api/v1/admin-settings/destination", destinationRouter);
app.use("/api/v1/admin-settings/room-type", roomTypesRouter);
app.use("/api/v1/admin-settings/meal-plan", mealPlanRouter);
app.use("/api/v1/admin-settings/hotel", hotelRouter);
app.use("/api/v1/admin-settings/activity", activityRouter);
app.use("/api/v1/admin-settings/transfer", transferRouter);
app.use("/api/v1/admin-settings/tax", taxRouter);
app.use("/api/v1/admin-settings/day-itinerary", dayItineraryRouter);
app.use("/api/v1/admin-settings/mail-setting", mailSettingRouter);
app.use("/api/v1/admin-settings/weather-setting", weatherSettingRouter);
app.use("/api/v1/admin-settings/currency", currencyRouter);
app.use("/api/v1/admin-settings/lead-source", leadSourceRouter);
app.use("/api/v1/admin-settings/package-theme", packageThemeRouter);
app.use("/api/v1/admin-settings/email-template", emailTemplateRouter);

//? Dashboard Routes :
app.use("/api/v1/client", clientRouter);
app.use("/api/v1/agent", agentRouter);
app.use("/api/v1/corporate", corporateRouter);
app.use("/api/v1/expenses", expenseRouter);
app.use("/api/v1/itinerary", itineraryRouter);
app.use("/api/v1/itinerary/build", buildRouter);
app.use("/api/v1/itinerary/price", priceRouter);
app.use(
  "/api/v1/query",
  queryRouter,
  proposalItineraryRouter,
  proposalBuildRouter,
  proposalPriceRouter,
  billingRouter,
  proposalRouter,
  queryFollowupRouter,
  guestRouter,
  voucherRouter,
  querySupplierRouter
);
app.use("/api/v1/payments", paymentLinkRouter);
app.use("/api/v1/dashboard", dashBoardRouter);

//? Reports Routes :
app.use("/api/v1/reports/attendace", attendanceRouter);
app.use("/api/v1/reports/followup", followupReportRouter);
app.use("/api/v1/reports/collection", collectionRouter);
app.use("/api/v1/reports/tours", toursRouter);
app.use("/api/v1/reports/notes", notesRouter);
app.use("/api/v1/reports/mis", misRouter);
app.use("/api/v1/reports/profit-loss", profitLossRouter);

//


//? Notification Routes:
app.use("/api/v1/notification", notificationSubscriptionRouter);

//! Route Not Found
app.use(notFound);

//! Global Error Middleware
app.use(globalErrorHandler);

//! GET PORT
const PORT = process.env.PORT || 8080;

//! Listen
app.listen(PORT, async () => {
  await scheduleAllTasks();
  console.log(`Server is listening on http://localhost:${PORT}`);
});
