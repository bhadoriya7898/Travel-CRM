import {
  ACCOMMODATION_PRICES,
  ACITIVITY_PRICE_MAP,
  ACITIVITY_PRICES,
} from "./build.constants.js";

const normalizeCategoryPrice = (price, category) => ({
  category,
  totalNet: Number(price?.totalNet || 0),
  totalMarkupValue: Number(price?.totalMarkupValue || 0),
  totalGross: Number(price?.totalGross || 0),
  discount: Number(price?.discount || 0),
  tax: Number(price?.tax || 0),
  total: Number(price?.total || 0),
  adultRate: Number(price?.adultRate || 0),
  childRate: Number(price?.childRate || 0),
});

export const calculateAccommodationsPrice = (
  data,
  price,
  previousPrice,
  pax
) => {
  const priceObject =
    previousPrice && Object.keys(previousPrice).length !== 0
      ? normalizeCategoryPrice(previousPrice, "accommodation")
      : {
        category: "accommodation",
        totalNet: 0,
        totalMarkupValue: 0,
        totalGross: 0,
        discount: 0,
        tax: 0,
        total: 0,
        adultRate: 0,
        childRate: 0,
      };

  const { adult = 0, child = 0 } = pax;
  const totalPax = adult + child;

  Object.entries(price).forEach(([key, cost]) => {
    if (
      !ACCOMMODATION_PRICES.includes(key) ||
      cost === undefined ||
      cost === 0 ||
      !data[key] ||
      data[key] === 0
    ) {
      return;
    }
    priceObject.totalNet += data[key] * cost;
  });

  if (priceObject.totalNet > 0 && data.markup > 0) {
    priceObject.totalMarkupValue = (priceObject.totalNet * data.markup) / 100;
  }

  if (priceObject.totalNet > 0) {
    priceObject.totalGross = Math.round(
      priceObject.totalNet + priceObject.totalMarkupValue
    );
    priceObject.total = Math.round(
      priceObject.totalGross - priceObject.discount + priceObject.tax
    );

    const perPax = Math.round(priceObject.totalNet / (totalPax || 1));

    if (adult > 0 && child === 0) {
      priceObject.adultRate += perPax * adult;
      priceObject.childRate = 0;
    } else if (adult === 0 && child > 0) {
      priceObject.adultRate = 0;
      priceObject.childRate += perPax * child;
    } else if (adult > 0 && child > 0) {
      priceObject.adultRate += perPax * adult;
      priceObject.childRate += perPax * child;
    }
  }

  return priceObject;
};
export const calculateSingleAccommodationPrice = (data, price) => {
  const priceDetails = {
    net: 0,
    gross: 0,
    markup: price.markup || 0,
    cost: 0,
  };

  Object.entries(price).forEach(([key, cost]) => {
    if (
      !ACCOMMODATION_PRICES.includes(key) ||
      cost === undefined ||
      cost === 0 ||
      !data[key] ||
      data[key] === 0
    ) {
      return;
    }
    priceDetails.net += data[key] * cost;
  });

  if (priceDetails.net > 0) {
    const markupValue = Math.round(
      (priceDetails.net * priceDetails.markup) / 100
    );
    priceDetails.gross = priceDetails.net + markupValue;
    priceDetails.cost = priceDetails.net;
  }

  return priceDetails;
};
export const recalculateAccommodationPricing = async (itinerary, price) => {
  const priceBuild = itinerary.pricing.find(
    ({ category }) => category === "accommodation"
  );
  if (!priceBuild) return;

  const accommodations = [];
  for (const accId of priceBuild.itemList) {
    for (const dayEntry of itinerary.build) {
      const acc = dayEntry.accommodation.find((a) => a._id.equals(accId));
      if (acc) accommodations.push(acc);
    }
  }

  const preservedPrice = priceBuild.price
    ? {
      ...priceBuild.price,
      totalNet: 0,
      totalMarkupValue: 0,
      totalGross: 0,
      total: 0,
      adultRate: 0,
      childRate: 0,
    }
    : {};

  priceBuild.price = accommodations.reduce(
    (acc, accommodation) =>
      calculateAccommodationsPrice(accommodation, price, acc, {
        adult: itinerary.adult,
        child: itinerary.child,
      }),
    preservedPrice
  );
};

export const calculateSingleActivityPrice = (data, price) => {
  const priceDetails = {
    net: 0,
    gross: 0,
    markup: price.markup || 0,
    cost: 0,
  };

  Object.entries(price).forEach(([key, cost]) => {
    const field = ACITIVITY_PRICE_MAP[key];
    if (
      !ACITIVITY_PRICES.includes(key) ||
      cost === undefined ||
      cost === 0 ||
      !data[field] ||
      data[field] === 0
    ) {
      return;
    }
    priceDetails.net += data[field] * cost;
  });

  if (priceDetails.net > 0) {
    const markupValue = Math.round(
      (priceDetails.net * priceDetails.markup) / 100
    );
    priceDetails.gross = priceDetails.net + markupValue;
    priceDetails.cost = priceDetails.net;
  }

  return priceDetails;
};
export const calculateActivitiesPrice = (data, price, previousPrice, pax) => {
  const priceObject =
    previousPrice && Object.keys(previousPrice).length !== 0
      ? normalizeCategoryPrice(previousPrice, "activity")
      : {
        category: "activity",
        totalNet: 0,
        totalMarkupValue: 0,
        totalGross: 0,
        discount: 0,
        tax: 0,
        total: 0,
        adultRate: 0,
        childRate: 0,
      };

  const { adult = 0, child = 0 } = pax;

  Object.entries(price).forEach(([key, cost]) => {
    const field = ACITIVITY_PRICE_MAP[key];
    if (
      !ACITIVITY_PRICES.includes(key) ||
      cost === undefined ||
      cost === 0 ||
      !data[field] ||
      data[field] === 0
    ) {
      return;
    }
    priceObject.totalNet += data[field] * cost;
  });

  if (priceObject.totalNet > 0 && data.markup > 0) {
    priceObject.totalMarkupValue = (priceObject.totalNet * data.markup) / 100;
  }

  if (priceObject.totalNet > 0) {
    priceObject.totalGross = Math.round(
      priceObject.totalNet + priceObject.totalMarkupValue
    );
    priceObject.total = Math.round(
      priceObject.totalGross - priceObject.discount + priceObject.tax
    );
    const totalPerAdult = price.adultRate * adult;
    const totalPerChild = price.childRate * child;

    if (adult > 0 && child === 0) {
      priceObject.adultRate += totalPerAdult;
      priceObject.childRate = 0;
    } else if (adult === 0 && child > 0) {
      priceObject.adultRate = 0;
      priceObject.childRate += totalPerChild;
    } else if (adult > 0 && child > 0) {
      priceObject.adultRate += totalPerAdult;
      priceObject.childRate += totalPerChild;
    }
  }

  return priceObject;
};
export const recalculateActivityPricing = async (itinerary, price) => {
  const priceBuild = itinerary.pricing.find(
    ({ category }) => category === "activity"
  );
  if (!priceBuild) return;

  const activities = [];
  for (const accId of priceBuild.itemList) {
    for (const dayEntry of itinerary.build) {
      const acc = dayEntry.activity.find((a) => a._id.equals(accId));
      if (acc) activities.push(acc);
    }
  }

  const preservedPrice = priceBuild.price
    ? {
      ...priceBuild.price,
      totalNet: 0,
      totalMarkupValue: 0,
      totalGross: 0,
      total: 0,
      adultRate: 0,
      childRate: 0,
    }
    : {};

  const { adult = 0, child = 0 } = itinerary;

  priceBuild.price = activities.reduce(
    (acc, activity) =>
      calculateActivitiesPrice(activity, price, acc, { adult, child }),
    preservedPrice
  );
};

export const calculateSingleTransportPrice = (data, price) => {
  const priceDetails = {
    net: 0,
    gross: 0,
    markup: price.markup || 0,
    cost: 0,
  };

  if (data.type === "PVT") {
    if (price.vehicleCost && price.vehicleCost > 0) {
      priceDetails.net = price.vehicleCost;
    }
  } else if (data.type === "SIC") {
    if (price.adultRate && data.adult > 0) {
      priceDetails.net += price.adultRate * data.adult;
    }
    if (price.childRate && data.child > 0) {
      priceDetails.net += price.childRate * data.child;
    }
  }

  if (priceDetails.net > 0) {
    const markupValue = Math.round(
      (priceDetails.net * priceDetails.markup) / 100
    );
    priceDetails.gross = priceDetails.net + markupValue;
    priceDetails.cost = priceDetails.net;
  }

  return priceDetails;
};
export const calculateTransportsPrice = (
  transport,
  price,
  previousPrice = null,
  pax
) => {
  const { type } = transport;
  const {
    vehicleCost = 0,
    adultRate: sicAdultRate = 0,
    childRate: sicChildRate = 0,
    markup = 0,
  } = price || {};

  const { adult = 0, child = 0 } = pax || {};
  const totalPax = adult + child;

  const basePrice =
    previousPrice && Object.keys(previousPrice).length ? previousPrice : {};

  const priceObject = {
    category: "transport",
    totalNet: Number(basePrice.totalNet || 0),
    totalMarkupValue: Number(basePrice.totalMarkupValue || 0),
    totalGross: Number(basePrice.totalGross || 0),
    discount: Number(basePrice.discount || 0),
    tax: Number(basePrice.tax || 0),
    total: Number(basePrice.total || 0),
    adultRate: Number(basePrice.adultRate || 0),
    childRate: Number(basePrice.childRate || 0),
  };

  // 1) Net
  if (type === "PVT") {
    // one vehicle cost (not per pax)
    if (vehicleCost && vehicleCost > 0) {
      priceObject.totalNet += vehicleCost;
    }
  } else if (type === "SIC") {
    // per pax prices
    if (sicAdultRate > 0 && adult > 0) {
      priceObject.totalNet += sicAdultRate * adult;
    }
    if (sicChildRate > 0 && child > 0) {
      priceObject.totalNet += sicChildRate * child;
    }
  }

  // 2) Markup & gross & total
  if (priceObject.totalNet > 0) {
    priceObject.totalMarkupValue =
      (priceObject.totalNet * (markup > 0 ? markup : 0)) / 100;

    priceObject.totalGross = Math.round(
      priceObject.totalNet + priceObject.totalMarkupValue
    );

    priceObject.total = Math.round(
      priceObject.totalGross - priceObject.discount + priceObject.tax
    );
  }

  if (type === "PVT") {
    if (priceObject.totalGross > 0) {
      const perPax = Math.round(vehicleCost / (totalPax || 1));

      if (adult > 0 && child === 0) {
        priceObject.adultRate += perPax * adult;
        priceObject.childRate = 0;
      } else if (adult === 0 && child > 0) {
        priceObject.adultRate = 0;
        priceObject.childRate += perPax * child;
      } else if (adult > 0 && child > 0) {
        priceObject.adultRate += perPax * adult;
        priceObject.childRate += perPax * child;
      }
    }
  } else if (type === "SIC") {
    if (sicAdultRate > 0 && adult > 0) {
      priceObject.adultRate += sicAdultRate * adult;
    }
    if (sicChildRate > 0 && child > 0) {
      priceObject.childRate += sicChildRate * child;
    }
  }

  return priceObject;
};
export const recalculateTransportPricing = async (itinerary, price) => {
  const priceBuild = itinerary.pricing.find(
    ({ category }) => category === "transport"
  );
  if (!priceBuild) return;

  const transports = [];

  for (const trnId of priceBuild.itemList) {
    for (const dayEntry of itinerary.build) {
      const trns = dayEntry.transport.find((a) => a._id.equals(trnId));
      if (trns) transports.push(trns);
    }
  }

  const preservedPrice = priceBuild.price
    ? {
      ...priceBuild.price,
      totalNet: 0,
      totalMarkupValue: 0,
      totalGross: 0,
      total: 0,
      adultRate: 0,
      childRate: 0,
    }
    : {};

  const { adult = 0, child = 0 } = itinerary;

  priceBuild.price = transports.reduce(
    (acc, transport) =>
      calculateTransportsPrice(transport, transport.price || price, acc, {
        adult,
        child,
      }),
    preservedPrice
  );
};

export const calculateSingleInsurancePrice = (data, price) => {
  const priceDetails = {
    net: 0,
    gross: 0,
    markup: price.markup || 0,
    cost: 0,
  };

  if (price.adultRate && data.adult > 0) {
    priceDetails.net += price.adultRate * data.adult;
  }
  if (price.childRate && data.child > 0) {
    priceDetails.net += price.childRate * data.child;
  }

  if (priceDetails.net > 0) {
    const markupValue = Math.round(
      (priceDetails.net * priceDetails.markup) / 100
    );
    priceDetails.gross = priceDetails.net + markupValue;
    priceDetails.cost = priceDetails.net;
  }

  return priceDetails;
};
export const calculateInsurancesPrice = (data, price, previousPrice) => {
  const priceObject =
    previousPrice && Object.keys(previousPrice).length !== 0
      ? normalizeCategoryPrice(previousPrice, "insurance")
      : {
        category: "insurance",
        totalNet: 0,
        totalMarkupValue: 0,
        totalGross: 0,
        discount: 0,
        tax: 0,
        total: 0,
        adultRate: 0,
        childRate: 0,
      };

  const { adult = 0, child = 0 } = data;

  if (price.adultRate && adult > 0) {
    priceObject.totalNet += price.adultRate * adult;
  }
  if (price.childRate && child > 0) {
    priceObject.totalNet += price.childRate * child;
  }

  if (priceObject.totalNet > 0 && data.markup > 0) {
    priceObject.totalMarkupValue = (priceObject.totalNet * data.markup) / 100;
  }

  if (priceObject.totalNet > 0) {
    priceObject.totalGross = Math.round(
      priceObject.totalNet + priceObject.totalMarkupValue
    );
    priceObject.total = Math.round(
      priceObject.totalGross - priceObject.discount + priceObject.tax
    );

    if (adult > 0 && child === 0) {
      priceObject.adultRate += price.adultRate * adult;
      priceObject.childRate = 0;
    } else if (adult === 0 && child > 0) {
      priceObject.adultRate = 0;
      priceObject.childRate += price.childRate * child;
    } else if (adult > 0 && child > 0) {
      priceObject.adultRate += price.adultRate * adult;
      priceObject.childRate += price.childRate * child;
    }
  }

  return priceObject;
};
export const recalculateInsurancePricing = async (itinerary, price) => {
  const priceBuild = itinerary.pricing.find(
    ({ category }) => category === "insurance"
  );
  if (!priceBuild) return;

  const insurances = [];
  for (const insurId of priceBuild.itemList) {
    for (const dayEntry of itinerary.build) {
      const insur = dayEntry.insurance.find((i) => i._id.equals(insurId));
      if (insur) insurances.push(insur);
    }
  }

  const preservedPrice = priceBuild.price
    ? {
      ...priceBuild.price,
      totalNet: 0,
      totalMarkupValue: 0,
      totalGross: 0,
      total: 0,
      adultRate: 0,
      childRate: 0,
    }
    : {};

  priceBuild.price = insurances.reduce(
    (acc, insurance) => calculateInsurancesPrice(insurance, price, acc),
    preservedPrice
  );
};

export const calculateSingleFlightPrice = (data, price) => {
  const priceDetails = {
    net: 0,
    gross: 0,
    markup: price.markup || 0,
    cost: 0,
  };

  if (price.adultRate && data.adult > 0) {
    priceDetails.net += price.adultRate * data.adult;
  }
  if (price.childRate && data.child > 0) {
    priceDetails.net += price.childRate * data.child;
  }

  if (priceDetails.net > 0) {
    const markupValue = Math.round(
      (priceDetails.net * priceDetails.markup) / 100
    );
    priceDetails.gross = priceDetails.net + markupValue;
    priceDetails.cost = priceDetails.net;
  }

  return priceDetails;
};
export const calculateFlightsPrice = (data, price, previousPrice) => {
  const priceObject =
    previousPrice && Object.keys(previousPrice).length !== 0
      ? normalizeCategoryPrice(previousPrice, "flight")
      : {
        category: "flight",
        totalNet: 0,
        totalMarkupValue: 0,
        totalGross: 0,
        discount: 0,
        tax: 0,
        total: 0,
        adultRate: 0,
        childRate: 0,
      };

  const { adult = 0, child = 0 } = data;

  if (price.adultRate && adult > 0) {
    priceObject.totalNet += price.adultRate * adult;
  }
  if (price.childRate && child > 0) {
    priceObject.totalNet += price.childRate * child;
  }

  if (priceObject.totalNet > 0 && data.markup > 0) {
    priceObject.totalMarkupValue = (priceObject.totalNet * data.markup) / 100;
  }

  if (priceObject.totalNet > 0) {
    priceObject.totalGross = Math.round(
      priceObject.totalNet + priceObject.totalMarkupValue
    );
    priceObject.total = Math.round(
      priceObject.totalGross - priceObject.discount + priceObject.tax
    );

    if (adult > 0 && child === 0) {
      priceObject.adultRate += price.adultRate * adult;
      priceObject.childRate = 0;
    } else if (adult === 0 && child > 0) {
      priceObject.adultRate = 0;
      priceObject.childRate += price.childRate * child;
    } else if (adult > 0 && child > 0) {
      priceObject.adultRate += price.adultRate * adult;
      priceObject.childRate += price.childRate * child;
    }
  }

  return priceObject;
};
export const recalculateFlightPricing = async (itinerary, price) => {
  const priceBuild = itinerary.pricing.find(
    ({ category }) => category === "flight"
  );
  if (!priceBuild) return;

  const flights = [];
  for (const flightId of priceBuild.itemList) {
    for (const dayEntry of itinerary.build) {
      const flight = dayEntry.flight.find((f) => f._id.equals(flightId));
      if (flight) flights.push(flight);
    }
  }

  const preservedPrice = priceBuild.price
    ? {
      ...priceBuild.price,
      totalNet: 0,
      totalMarkupValue: 0,
      totalGross: 0,
      total: 0,
      adultRate: 0,
      childRate: 0,
    }
    : {};

  priceBuild.price = flights.reduce(
    (acc, flight) => calculateFlightsPrice(flight, price, acc),
    preservedPrice
  );
};

export const applyTaxAndDiscount = (
  priceObject,
  action,
  taxData,
  discountInput,
  type
) => {
  if (!priceObject) return;

  // LEVEL 1 SCHEMA FIX:
  // We no longer calculate 'priceObject.tax' or 'priceObject.total' directly on the category.
  // We ONLY store the global tax/discount percentages directly to be rolled up to Level 2.
  if (action === "apply_tax") {
    priceObject.taxDetails = taxData;
    priceObject.taxPercentage = parseFloat(taxData?.percentage || 0);
  } else if (action === "apply_discount") {
    priceObject.discountPercentage = parseFloat(discountInput || 0);
  }
};

export const updateGlobalPriceDetails = async (
  itinerary,
  newExtraMarkup = null
) => {
  let totalNet = 0;
  let totalCategoryMarkup = 0;

  // Track inputs to compute proportional pax weights
  let adultNetContribution = 0;
  let childNetContribution = 0;

  let globalTaxPct = 0;
  let globalDiscountPct = 0;

  // 1. Rollup Level 1 (Category Data)
  if (itinerary.pricing && Array.isArray(itinerary.pricing)) {
    itinerary.pricing.forEach((categoryBuild) => {
      const p = categoryBuild.price;
      if (p && Object.keys(p).length > 0) {
        totalNet += parseFloat(p.totalNet || 0);
        totalCategoryMarkup += parseFloat(p.totalMarkupValue || 0);

        // category.adultRate naturally holds the accumulated Net pax costs from Level 1
        adultNetContribution += parseFloat(p.adultRate || 0);
        childNetContribution += parseFloat(p.childRate || 0);

        if (p.taxPercentage) globalTaxPct = Math.max(globalTaxPct, p.taxPercentage);
        if (p.discountPercentage) globalDiscountPct = Math.max(globalDiscountPct, p.discountPercentage);
      }
    });
  }

  const extraMarkup = newExtraMarkup !== null
    ? parseFloat(newExtraMarkup)
    : parseFloat(itinerary.priceDetails?.extraMarkup || 0);

  // 2. LEVEL 2 - GLOBAL ENGINE (Single truth tax & discount application)
  const globalSubtotal = totalNet + totalCategoryMarkup + extraMarkup;
  const globalDiscountValue = (globalSubtotal * globalDiscountPct) / 100;
  const afterDiscount = globalSubtotal - globalDiscountValue;
  const globalTaxValue = (afterDiscount * globalTaxPct) / 100;
  const finalPrice = Math.round(afterDiscount + globalTaxValue);

  // 3. LEVEL 2.5 - WEIGHTED PAX RATES
  const adultCount = itinerary.adult || 1;
  const childCount = itinerary.child || 0;

  let finalAdultRate = 0;
  let finalChildRate = 0;

  if (totalNet > 0) {
    const adultWeight = adultNetContribution / totalNet;
    const childWeight = childNetContribution / totalNet;

    finalAdultRate = Math.round((finalPrice * adultWeight) / adultCount);
    if (childCount > 0) {
      finalChildRate = Math.round((finalPrice * childWeight) / childCount);
    }
  } else {
    // Failsafe exact split if no net costs discovered
    const paxSplit = finalPrice / (adultCount + childCount);
    finalAdultRate = Math.round(paxSplit);
    finalChildRate = childCount > 0 ? Math.round(paxSplit) : 0;
  }

  itinerary.priceDetails = {
    totalNet: Number(totalNet.toFixed(2)),
    totalGross: Number((totalNet + totalCategoryMarkup).toFixed(2)),
    totalMarkup: Number(totalCategoryMarkup.toFixed(2)),
    extraMarkup: Number(extraMarkup.toFixed(2)),
    totalTax: Number(globalTaxValue.toFixed(2)),
    totalDiscount: Number(globalDiscountValue.toFixed(2)),
    totalPriceWithoutDiscount: Number(globalSubtotal.toFixed(2)),
    finalPrice: Number(finalPrice.toFixed(2)),
    totalPrice: Number(finalPrice.toFixed(2)),
    adultRate: finalAdultRate,
    childRate: finalChildRate,
  };

  return itinerary;
};
