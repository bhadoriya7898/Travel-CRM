import { Router } from "express";
import {
  createProposalItinerary,
  editProposalBuildImages,
  editProposalItineraryCoverImage,
  getProposalItineraryPDF,
  getProposalItineraryPublicLink,
  shareProposalItineraryPrivately,
  toggleProposalItineraryLinkSharing,
  updateProposalBuildDayInfo,
  updateProposalItinerary,
} from "../../../controllers/queryControllers/proposalControllers/proposal.itinerary.controller.js";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../../middlewares/tenantResolver.js";
import { upload } from "../../../config/multer.js";

export const proposalItineraryRouter = Router();

proposalItineraryRouter.post(
  "/:queryId/proposals/:proposalId/itinerary/create",
  isLoggedIn,
  tenantResolver,
  createProposalItinerary
);

proposalItineraryRouter.post(
  "/:queryId/proposals/:proposalId/itinerary/update",
  isLoggedIn,
  tenantResolver,
  updateProposalItinerary
);

proposalItineraryRouter.patch(
  "/:queryId/proposals/:proposalId/build-image",
  isLoggedIn,
  tenantResolver,
  upload.single("image"),
  editProposalBuildImages
);

proposalItineraryRouter.patch(
  "/:queryId/proposals/:proposalId/itinerary-image",
  isLoggedIn,
  tenantResolver,
  upload.single("image"),
  editProposalItineraryCoverImage
);

proposalItineraryRouter.patch(
  "/:queryId/proposals/:proposalId/toggle-link-sharing",
  isLoggedIn,
  tenantResolver,
  toggleProposalItineraryLinkSharing
);

proposalItineraryRouter.get(
  "/:queryId/proposals/:proposalId/:token",
  getProposalItineraryPublicLink
);

proposalItineraryRouter.put(
  "/:queryId/proposals/:proposalId/update-day-info",
  isLoggedIn,
  tenantResolver,
  updateProposalBuildDayInfo
);

proposalItineraryRouter.post(
  "/:queryId/proposals/:proposalId/export/pdf",
  isLoggedIn,
  tenantResolver,
  getProposalItineraryPDF
);

proposalItineraryRouter.post(
  "/proposals/private/email",
  isLoggedIn,
  tenantResolver,
  shareProposalItineraryPrivately
);
