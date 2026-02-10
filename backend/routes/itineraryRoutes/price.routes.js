import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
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
  tenantResolver,
  updateAccommodationPrice
);

priceRouter.post(
  "/:itineraryId/activity/:activityId",
  isLoggedIn,
  tenantResolver,
  updateActivityPrice
);

priceRouter.post(
  "/:itineraryId/transport/:transportId",
  isLoggedIn,
  tenantResolver,
  updateTransportPrice
);

priceRouter.post(
  "/:itineraryId/insurance/:insuranceId",
  isLoggedIn,
  tenantResolver,
  updateInsurancePrice
);

priceRouter.post(
  "/:itineraryId/flight/:flightId",
  isLoggedIn,
  tenantResolver,
  updateFlightPrice
);

priceRouter.post(
  "/:itineraryId/tax-discount/",
  isLoggedIn,
  tenantResolver,
  updateTaxAndDiscount
);

priceRouter.post(
  "/:itineraryId/extra-markup/",
  isLoggedIn,
  tenantResolver,
  updateExtraMarkup
);
