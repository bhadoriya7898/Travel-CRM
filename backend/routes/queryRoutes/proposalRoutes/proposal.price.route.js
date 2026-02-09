import { Router } from "express";
import {
  updateAccommodationProposalPrice,
  updateActivityProposalPrice,
  updateExtraMarkupProposal,
  updateFlightProposalPrice,
  updateInsuranceProposalPrice,
  updateTaxAndDiscountProposal,
  updateTransportProposalPrice,
} from "../../../controllers/queryControllers/proposalControllers/proposal.price.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../../middlewares/tenantResolver.js";

export const proposalPriceRouter = Router();

proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/accommodation/:accommodationId",
  isLoggedIn,
  tenantResolver,
  updateAccommodationProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/activity/:activityId",
  isLoggedIn,
  tenantResolver,
  updateActivityProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/transport/:transportId",
  isLoggedIn,
  tenantResolver,
  updateTransportProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/insurance/:insuranceId",
  isLoggedIn,
  tenantResolver,
  updateInsuranceProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/flight/:flightId",
  isLoggedIn,
  tenantResolver,
  updateFlightProposalPrice
);

proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/tax-discount",
  isLoggedIn,
  tenantResolver,
  updateTaxAndDiscountProposal
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/extra-markup",
  isLoggedIn,
  tenantResolver,
  updateExtraMarkupProposal
);
