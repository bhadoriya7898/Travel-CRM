import { Router } from "express";
import {
  addAccommodationProposal,
  addActivityProposal,
  addFlightProposal,
  addInsuranceProposal,
  addTransportProposal,
  editAccommodationProposal,
  editActivityProposal,
  editFlightProposal,
  editInsuranceProposal,
  editTransportProposal,
} from "../../../controllers/queryControllers/proposalControllers/proposal.build.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";

export const proposalBuildRouter = Router();

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/accommodation",
  isLoggedIn,
  addAccommodationProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/accommodation/:accommodationId",
  isLoggedIn,
  editAccommodationProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/activity",
  isLoggedIn,
  addActivityProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/activity/:activityId",
  isLoggedIn,
  editActivityProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/transport",
  isLoggedIn,
  addTransportProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/transport/:transportId",
  isLoggedIn,
  editTransportProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/insurance",
  isLoggedIn,
  addInsuranceProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/insurance/:insuranceId",
  isLoggedIn,
  editInsuranceProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/flight",
  isLoggedIn,
  addFlightProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/flight/:flightId",
  isLoggedIn,
  editFlightProposal
);
