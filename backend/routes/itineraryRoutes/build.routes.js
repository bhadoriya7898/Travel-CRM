import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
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

buildRouter.post(
  "/:itineraryId/accommodation",
  isLoggedIn,
  tenantResolver,
  addAccommodation
);

buildRouter.put(
  "/:itineraryId/accommodation/:accommodationId",
  isLoggedIn,
  tenantResolver,
  editAccommodation
);

buildRouter.post(
  "/:itineraryId/activity",
  isLoggedIn,
  tenantResolver,
  addActivity
);
buildRouter.put(
  "/:itineraryId/activity/:activityId",
  isLoggedIn,
  tenantResolver,
  editActivity
);

buildRouter.post(
  "/:itineraryId/transport",
  isLoggedIn,
  tenantResolver,
  addTransport
);
buildRouter.put(
  "/:itineraryId/transport/:transportId",
  isLoggedIn,
  tenantResolver,
  editTransport
);

buildRouter.post(
  "/:itineraryId/insurance",
  isLoggedIn,
  tenantResolver,
  addInsurance
);
buildRouter.put(
  "/:itineraryId/insurance/:insuranceId",
  isLoggedIn,
  tenantResolver,
  editInsurance
);

buildRouter.post("/:itineraryId/flight", isLoggedIn, tenantResolver, addFlight);
buildRouter.put(
  "/:itineraryId/flight/:flightId",
  isLoggedIn,
  tenantResolver,
  editFlight
);
