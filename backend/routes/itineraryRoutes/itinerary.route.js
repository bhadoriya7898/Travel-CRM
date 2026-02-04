import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  createItinerary,
  duplicateItinerary,
  editBuildImages,
  editItineraryCoverImage,
  getItinerariesByBranch,
  getItinerary,
  getItineraryById,
  getItineraryPDF,
  getItineraryPublicLink,
  shareItineraryPrivately,
  toggleLinkSharing,
  updateDayInfo,
  updateItinerary,
} from "../../controllers/itineraryControllers/itinerary.controller.js";
import { upload } from "../../config/multer.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";

export const itineraryRouter = Router();

//! Create itinerary using state :
itineraryRouter.post("/create", isLoggedIn, tenantResolver, createItinerary);

//! Get itinerary :
itineraryRouter.get("/get", isLoggedIn, tenantResolver, getAllowedRoles, getItinerary);

//! Get itinerary By Id :
itineraryRouter.get("/get/:itineraryId", isLoggedIn, tenantResolver, getItineraryById);

//! Get itinerary By Branch :
itineraryRouter.get(
  "/get/branch/:branchId",
  isLoggedIn,
  tenantResolver,
  getItinerariesByBranch
);

//! Duplicate Itinerary :
itineraryRouter.post("/duplicate", isLoggedIn, tenantResolver, duplicateItinerary);

//! Update itinerary:
itineraryRouter.put("/update/:itineraryId", isLoggedIn, tenantResolver, updateItinerary);

//! Upload Cover Image:
itineraryRouter.post(
  "/update/cover-image",
  isLoggedIn,
  tenantResolver,
  upload.single("image"),
  editItineraryCoverImage
);

//! Upload Services Image:
itineraryRouter.put(
  "/update/service-image/:itineraryId",
  isLoggedIn,
  tenantResolver,
  upload.single("image"),
  editBuildImages
);

//! Toggle Link Sharing(private) :
itineraryRouter.post("/link-sharing", isLoggedIn, tenantResolver, toggleLinkSharing);

//! Share Itinerary(public) :
itineraryRouter.get("/public/:token", getItineraryPublicLink);

itineraryRouter.post("/private/email", isLoggedIn, tenantResolver, shareItineraryPrivately);

itineraryRouter.post("/export/pdf", isLoggedIn, tenantResolver, getItineraryPDF);

itineraryRouter.put("/update-day-info/:itineraryId", isLoggedIn, tenantResolver, updateDayInfo);
