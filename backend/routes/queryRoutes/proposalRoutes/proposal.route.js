import { Router } from "express";
import {
  confirmItinerary,
  getProposal,
  insertProposalIntoQuery,
} from "../../../controllers/queryControllers/proposalControllers/proposal.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";

export const proposalRouter = Router();

//! Add Query Proposals (private) :
proposalRouter.post("/create/proposals", isLoggedIn, insertProposalIntoQuery);

//! Confirm Itinerary (private) :
proposalRouter.post("/confirm/itinerary", isLoggedIn, confirmItinerary);

//! GET PROPOSAL :(private)
proposalRouter.get("/:queryId/proposals/:proposalId", isLoggedIn, getProposal);
