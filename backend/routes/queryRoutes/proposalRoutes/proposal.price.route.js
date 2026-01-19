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

export const proposalPriceRouter = Router();

proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/accommodation/:accommodationId",
  isLoggedIn,
  updateAccommodationProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/activity/:activityId",
  isLoggedIn,
  updateActivityProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/transport/:transportId",
  isLoggedIn,
  updateTransportProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/insurance/:insuranceId",
  isLoggedIn,
  updateInsuranceProposalPrice
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/flight/:flightId",
  isLoggedIn,
  updateFlightProposalPrice
);

proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/tax-discount",
  isLoggedIn,
  updateTaxAndDiscountProposal
);
proposalPriceRouter.post(
  "/:queryId/proposals/:proposalId/price/extra-markup",
  isLoggedIn,
  updateExtraMarkupProposal
);
