import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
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
itineraryRouter.post("/create", isLoggedIn, createItinerary);

//! Get itinerary :
itineraryRouter.get("/get", isLoggedIn, getAllowedRoles, getItinerary);

//! Get itinerary By Id :
itineraryRouter.get("/get/:itineraryId", isLoggedIn, getItineraryById);

//! Get itinerary By Branch :
itineraryRouter.get(
  "/get/branch/:branchId",
  isLoggedIn,
  getItinerariesByBranch
);

//! Duplicate Itinerary :
itineraryRouter.post("/duplicate", isLoggedIn, duplicateItinerary);

//! Update itinerary:
itineraryRouter.put("/update/:itineraryId", isLoggedIn, updateItinerary);

//! Upload Cover Image:
itineraryRouter.post(
  "/update/cover-image",
  isLoggedIn,
  upload.single("image"),
  editItineraryCoverImage
);

//! Upload Services Image:
itineraryRouter.put(
  "/update/service-image/:itineraryId",
  isLoggedIn,
  upload.single("image"),
  editBuildImages
);

//! Toggle Link Sharing(private) :
itineraryRouter.post("/link-sharing", isLoggedIn, toggleLinkSharing);

//! Share Itinerary(public) :
itineraryRouter.get("/public/:token", getItineraryPublicLink);

itineraryRouter.post("/private/email", isLoggedIn, shareItineraryPrivately);

itineraryRouter.post("/export/pdf", isLoggedIn, getItineraryPDF);

itineraryRouter.put("/update-day-info/:itineraryId", isLoggedIn, updateDayInfo);
