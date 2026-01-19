import {
  applyTaxAndDiscount,
  calculateSingleAccommodationPrice,
  calculateSingleActivityPrice,
  calculateSingleFlightPrice,
  calculateSingleInsurancePrice,
  calculateSingleTransportPrice,
  recalculateAccommodationPricing,
  recalculateActivityPricing,
  recalculateFlightPricing,
  recalculateInsurancePricing,
  recalculateTransportPricing,
  updateGlobalPriceDetails,
} from "../../../utils/build.utils.js";
import {
  accommodationPriceValidator,
  activityPriceValidator,
  flightPriceValidator,
  insurancePriceValidator,
  transportPriceValidator,
} from "../../../validators/price.validate.js";

export const updateAccommodationPriceCore = async (
  itinerary,
  accId,
  data,
  day,
  markup
) => {
  const result = accommodationPriceValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Accommodation validation failed", result.error.issues),
    };
  }

  let dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    dayBuild = {
      day,
      accommodation: [],
      activity: [],
      transport: [],
      flight: [],
      insurance: [],
    };
    itinerary.build.push(dayBuild);
  }

  const accommodationItem = dayBuild.accommodation.find(
    ({ _id }) => _id.toString() === accId
  );
  if (!accommodationItem) {
    return {
      error: new Error("Accommodation not found for pricing update!"),
    };
  }

  const priceDetails = calculateSingleAccommodationPrice(accommodationItem, {
    ...result.data,
    markup,
  });

  accommodationItem.price = { ...accommodationItem.price, ...result.data };
  accommodationItem.net = priceDetails.net;
  accommodationItem.gross = priceDetails.gross;
  accommodationItem.cost = priceDetails.cost;
  accommodationItem.markup = markup || 0;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "accommodation"
  );
  if (!priceBuild) {
    // priceBuild = {
    //   category: "accommodation",
    //   itemList: [accId],
    //   price: priceDetails,
    // };
    // itinerary.pricing.push(priceBuild);
    return {
      error: new Error("Price build not found for this accommodation."),
    };
  }
  if (!priceBuild.itemList.includes(accId)) {
    priceBuild.itemList.push(accId);
  }

  await recalculateAccommodationPricing(itinerary, result.data);
  await updateGlobalPriceDetails(itinerary);

  return { itinerary };
};

export const updateActivityPriceCore = async (
  itinerary,
  actId,
  data,
  day,
  markup
) => {
  const result = activityPriceValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Activity validation failed", result.error.issues),
    };
  }

  let dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    dayBuild = {
      day,
      accommodation: [],
      activity: [],
      transport: [],
      flight: [],
      insurance: [],
    };
    itinerary.build.push(dayBuild);
  }

  const activityItem = dayBuild.activity.find(
    ({ _id }) => _id.toString() === actId
  );
  if (!activityItem) {
    return {
      error: new Error("Activity not found for pricing update!"),
    };
  }

  const priceDetails = calculateSingleActivityPrice(activityItem, {
    ...result.data,
    markup,
  });

  activityItem.price = { ...activityItem.price, ...result.data };
  activityItem.net = priceDetails.net;
  activityItem.gross = priceDetails.gross;
  activityItem.cost = priceDetails.cost;
  activityItem.markup = markup || 0;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "activity"
  );
  if (!priceBuild) {
    return {
      error: new Error("Price build not found for this activity."),
    };
  }
  if (!priceBuild.itemList.includes(actId)) {
    priceBuild.itemList.push(actId);
  }

  await recalculateActivityPricing(itinerary, result.data);
  await updateGlobalPriceDetails(itinerary);

  return { itinerary };
};

export const updateTransportPriceCore = async (
  itinerary,
  transId,
  data,
  day,
  markup
) => {
  const result = transportPriceValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Transport validation failed", result.error.issues),
    };
  }

  let dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    dayBuild = {
      day,
      accommodation: [],
      activity: [],
      transport: [],
      flight: [],
      insurance: [],
    };
    itinerary.build.push(dayBuild);
  }

  const transportItem = dayBuild.transport.find(
    ({ _id }) => _id.toString() === transId
  );
  if (!transportItem) {
    return {
      error: new Error("Transport not found for pricing update!"),
    };
  }

  const priceDetails = calculateSingleTransportPrice(transportItem, {
    ...result.data,
    markup,
  });

  transportItem.price = { ...transportItem.price, ...result.data };
  transportItem.net = priceDetails.net;
  transportItem.gross = priceDetails.gross;
  transportItem.cost = priceDetails.cost;
  transportItem.markup = markup || 0;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "transport"
  );
  if (!priceBuild) {
    return {
      error: new Error("Price build not found for this transport."),
    };
  }
  if (!priceBuild.itemList.includes(transId)) {
    priceBuild.itemList.push(transId);
  }

  await recalculateTransportPricing(itinerary, result.data);
  await updateGlobalPriceDetails(itinerary);

  return { itinerary };
};

export const updateInsurancePriceCore = async (
  itinerary,
  insuId,
  data,
  day,
  markup
) => {
  const result = insurancePriceValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Insurance validation failed", result.error.issues),
    };
  }

  let dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    dayBuild = {
      day,
      accommodation: [],
      activity: [],
      transport: [],
      flight: [],
      insurance: [],
    };
    itinerary.build.push(dayBuild);
  }

  const insuranceItem = dayBuild.insurance.find(
    ({ _id }) => _id.toString() === insuId
  );
  if (!insuranceItem) {
    return {
      error: new Error("Insurance not found for pricing update!"),
    };
  }

  const priceDetails = calculateSingleInsurancePrice(insuranceItem, {
    ...result.data,
    markup,
  });
  if (!insuranceItem.price) {
    insuranceItem.price = {};
  }
  insuranceItem.price = { ...insuranceItem.price, ...result.data };
  insuranceItem.net = priceDetails.net;
  insuranceItem.gross = priceDetails.gross;
  insuranceItem.cost = priceDetails.cost;
  insuranceItem.markup = markup || 0;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "insurance"
  );
  if (!priceBuild) {
    return {
      error: new Error("Price build not found for this insurance."),
    };
  }
  if (!priceBuild.itemList.includes(insuId)) {
    priceBuild.itemList.push(insuId);
  }

  await recalculateInsurancePricing(itinerary, result.data);
  await updateGlobalPriceDetails(itinerary);

  return { itinerary };
};

export const updateFlightPriceCore = async (
  itinerary,
  flightId,
  data,
  day,
  markup
) => {
  const result = flightPriceValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Flight validation failed", result.error.issues),
    };
  }

  let dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    dayBuild = {
      day,
      accommodation: [],
      activity: [],
      transport: [],
      flight: [],
      insurance: [],
    };
    itinerary.build.push(dayBuild);
  }

  const flightItem = dayBuild.flight.find(
    ({ _id }) => _id.toString() === flightId
  );
  if (!flightItem) {
    return {
      error: new Error("Flight not found for pricing update!"),
    };
  }

  const priceDetails = calculateSingleFlightPrice(flightItem, {
    ...result.data,
    markup,
  });
  if (!flightItem.price) {
    flightItem.price = {};
  }
  flightItem.price = { ...flightItem.price, ...result.data };
  flightItem.net = priceDetails.net;
  flightItem.gross = priceDetails.gross;
  flightItem.cost = priceDetails.cost;
  flightItem.markup = markup || 0;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "flight"
  );
  if (!priceBuild) {
    return {
      error: new Error("Price build not found for this flight."),
    };
  }
  if (!priceBuild.itemList.includes(flightId)) {
    priceBuild.itemList.push(flightId);
  }

  await recalculateFlightPricing(itinerary, result.data);
  await updateGlobalPriceDetails(itinerary);

  return { itinerary };
};

export const updateTaxAndDiscountCore = async (
  itinerary,
  type,
  action,
  taxData,
  discountPercentage
) => {
  const processPriceUpdate = (priceObj) => {
    applyTaxAndDiscount(priceObj, action, taxData, discountPercentage);
  };

  if (type === "all") {
    itinerary.pricing.forEach((priceBuild) => {
      if (priceBuild.price) {
        processPriceUpdate(priceBuild.price);
      }
    });
  } else {
    const priceBuild = itinerary.pricing.find((p) => p.category === type);

    if (!priceBuild || !priceBuild.price) {
      return {
        error: new Error(`Pricing for category '${type}' not found or empty.`),
      };
    }

    processPriceUpdate(priceBuild.price);
  }

  return { itinerary: await updateGlobalPriceDetails(itinerary) };
};

export const updateExtraMarkupCore = async (itinerary, extraMarkup) => {
  const updatedItinerary = await updateGlobalPriceDetails(
    itinerary,
    extraMarkup
  );

  if (!updatedItinerary)
    return { error: new Error("Failed to update extra markup") };

  return { itinerary: updatedItinerary };
};
