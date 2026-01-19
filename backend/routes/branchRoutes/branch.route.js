import express from "express";
import {
  createBranch,
  getBranch,
  updateBranch,
} from "../../controllers/branchController/branch.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { isAdmin } from "../../middlewares/isAdmin.js";
import { checkUserType } from "../../middlewares/checkUserType.js";

export const branchRouter = express.Router();

//! Create Branch(private)
branchRouter.post("/create", isLoggedIn, isAdmin, createBranch);

//! Get Branch(private)
branchRouter.get("/get", isLoggedIn, checkUserType, getBranch);

//! Update Branch(private)
branchRouter.put("/update", isLoggedIn, isAdmin, updateBranch);
