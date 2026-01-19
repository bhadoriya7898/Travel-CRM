import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  addAccommodation,
  addActivity,
  addFlight,
  addInsurance,
  addTransport,
  editAccommodation,
  editActivity,
  editFlight,
  editInsurance,
  editTransport,
} from "../../controllers/itineraryControllers/build.controller.js";

export const buildRouter = Router();

buildRouter.post("/:itineraryId/accommodation", isLoggedIn, addAccommodation);

buildRouter.put(
  "/:itineraryId/accommodation/:accommodationId",
  isLoggedIn,
  editAccommodation
);

buildRouter.post("/:itineraryId/activity", isLoggedIn, addActivity);
buildRouter.put("/:itineraryId/activity/:activityId", isLoggedIn, editActivity);

buildRouter.post("/:itineraryId/transport", isLoggedIn, addTransport);
buildRouter.put(
  "/:itineraryId/transport/:transportId",
  isLoggedIn,
  editTransport
);

buildRouter.post("/:itineraryId/insurance", isLoggedIn, addInsurance);
buildRouter.put(
  "/:itineraryId/insurance/:insuranceId",
  isLoggedIn,
  editInsurance
);

buildRouter.post("/:itineraryId/flight", isLoggedIn, addFlight);
buildRouter.put("/:itineraryId/flight/:flightId", isLoggedIn, editFlight);
