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
import { tenantResolver } from "../../../middlewares/tenantResolver.js";

export const proposalBuildRouter = Router();

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/accommodation",
  isLoggedIn,
  tenantResolver,
  addAccommodationProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/accommodation/:accommodationId",
  isLoggedIn,
  tenantResolver,
  editAccommodationProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/activity",
  isLoggedIn,
  tenantResolver,
  addActivityProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/activity/:activityId",
  isLoggedIn,
  tenantResolver,
  editActivityProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/transport",
  isLoggedIn,
  tenantResolver,
  addTransportProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/transport/:transportId",
  isLoggedIn,
  tenantResolver,
  editTransportProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/insurance",
  isLoggedIn,
  tenantResolver,
  addInsuranceProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/insurance/:insuranceId",
  isLoggedIn,
  tenantResolver,
  editInsuranceProposal
);

proposalBuildRouter.post(
  "/:queryId/proposals/:proposalId/build/flight",
  isLoggedIn,
  tenantResolver,
  addFlightProposal
);
proposalBuildRouter.put(
  "/:queryId/proposals/:proposalId/build/flight/:flightId",
  isLoggedIn,
  tenantResolver,
  editFlightProposal
);
