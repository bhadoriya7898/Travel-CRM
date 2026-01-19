import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  updateAccommodationPrice,
  updateActivityPrice,
  updateExtraMarkup,
  updateFlightPrice,
  updateInsurancePrice,
  updateTaxAndDiscount,
  updateTransportPrice,
} from "../../controllers/itineraryControllers/price.controller.js";

export const priceRouter = Router();

priceRouter.post(
  "/:itineraryId/accommodation/:accommodationId",
  isLoggedIn,
  updateAccommodationPrice
);

priceRouter.post(
  "/:itineraryId/activity/:activityId",
  isLoggedIn,
  updateActivityPrice
);

priceRouter.post(
  "/:itineraryId/transport/:transportId",
  isLoggedIn,
  updateTransportPrice
);

priceRouter.post(
  "/:itineraryId/insurance/:insuranceId",
  isLoggedIn,
  updateInsurancePrice
);

priceRouter.post(
  "/:itineraryId/flight/:flightId",
  isLoggedIn,
  updateFlightPrice
);

priceRouter.post(
  "/:itineraryId/tax-discount/",
  isLoggedIn,
  updateTaxAndDiscount
);

priceRouter.post("/:itineraryId/extra-markup/", isLoggedIn, updateExtraMarkup);
