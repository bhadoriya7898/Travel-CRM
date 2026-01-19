import { Router } from "express";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import {
  addFollowup,
  confirmFollowup,
} from "../../../controllers/queryControllers/followupsControllers/followup.controller.js";

export const queryFollowupRouter = Router();

//! Add followup (private) :
queryFollowupRouter.post("/create/followup", isLoggedIn, addFollowup);

//! Confirm followup (private) :
queryFollowupRouter.post("/confirm/followup", isLoggedIn, confirmFollowup);
