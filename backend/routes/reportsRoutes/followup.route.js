import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import { getFollowupsReports } from "../../controllers/reportsController/followupsReports.controller.js";

export const followupReportRouter = Router();

followupReportRouter.get("/get", isLoggedIn, tenantResolver, getFollowupsReports);
