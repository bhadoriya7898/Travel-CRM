import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  getCollectionReports,
  getCollectionReportsByBranch,
} from "../../controllers/reportsController/collection.controller.js";

export const collectionRouter = express.Router();

collectionRouter.get("/get", isLoggedIn, tenantResolver, getCollectionReports);

collectionRouter.get(
  "/get/branch/:branchId",
  isLoggedIn,
  tenantResolver,
  getCollectionReportsByBranch
);
