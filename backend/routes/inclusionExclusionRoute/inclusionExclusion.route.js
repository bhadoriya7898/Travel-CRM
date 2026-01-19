import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import {
  getInclusionExclusions,
  getInclusionExclusionsByBranch,
  updateInclusionExclusion,
} from "../../controllers/inclusionExclusionController/inclusionExclusion.controller.js";

export const inclusionExclusionRouter = express.Router();

//! Update Settings(private)
inclusionExclusionRouter.put(
  "/update",
  isLoggedIn,
  checkUserType,
  updateInclusionExclusion
);

//! Get Settings(private)
inclusionExclusionRouter.get("/get", isLoggedIn, getInclusionExclusions);

//! Get Settings By Branch(private)
inclusionExclusionRouter.get(
  "/get/:branch",
  isLoggedIn,
  getInclusionExclusionsByBranch
);
