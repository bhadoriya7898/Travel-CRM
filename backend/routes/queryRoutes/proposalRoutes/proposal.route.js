import { Router } from "express";
import {
  confirmItinerary,
  getProposal,
  insertProposalIntoQuery,
} from "../../../controllers/queryControllers/proposalControllers/proposal.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../../middlewares/tenantResolver.js";

export const proposalRouter = Router();

//! Add Query Proposals (private) :
proposalRouter.post(
  "/create/proposals",
  isLoggedIn,
  tenantResolver,
  insertProposalIntoQuery
);

//! Confirm Itinerary (private) :
proposalRouter.post(
  "/confirm/itinerary",
  isLoggedIn,
  tenantResolver,
  confirmItinerary
);

//! GET PROPOSAL :(private)
proposalRouter.get(
  "/:queryId/proposals/:proposalId",
  isLoggedIn,
  tenantResolver,
  getProposal
);
