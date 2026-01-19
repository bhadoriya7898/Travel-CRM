import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  getCollectionReports,
  getCollectionReportsByBranch,
} from "../../controllers/reportsController/collection.controller.js";

export const collectionRouter = express.Router();

collectionRouter.get("/get", isLoggedIn, getCollectionReports);

collectionRouter.get(
  "/get/branch/:branchId",
  isLoggedIn,
  getCollectionReportsByBranch
);
