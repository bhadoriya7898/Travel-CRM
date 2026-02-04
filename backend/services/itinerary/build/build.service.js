import { formatLocalDate } from "../../../utils/utils.js";
import {
  accommodationValidator,
  activityValidator,
  flightValidator,
  insuranceValidator,
  transportValidator,
} from "../../../validators/build.validate.js";
import { zodError } from "../../../utils/zodError.js";
import {
  calculateAccommodationsPrice,
  calculateActivitiesPrice,
  calculateSingleAccommodationPrice,
  calculateSingleActivityPrice,
  calculateSingleTransportPrice,
  calculateTransportsPrice,
  recalculateAccommodationPricing,
  recalculateActivityPricing,
  recalculateTransportPricing,
} from "../../../utils/build.utils.js";
// import { DefaultSetting } from "../../../models/DefaultSettings/defaultSettings.js";
// import { InclusionExclusion } from "../../../models/inclusionExclusion/inclusionExclusion.js";

export const createInitialBuild = (startDate, endDate) => {
  const build = [];

  let currentDate = new Date(`${startDate}T00:00:00`);
  const lastDate = new Date(`${endDate}T00:00:00`);

  while (currentDate <= lastDate) {
    build.push({
      day: formatLocalDate(currentDate),
      accommodation: [],
      activity: [],
      transport: [],
      flight: [],
      insurance: [],
      title: "",
      description: "",
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return build;
};

export const getDefaultPackageTerms = async (
  branch,
  DefaultSetting,
  InclusionExclusion
) => {
  if (!branch) return [];
  const packageTerms = [];
  const defaultSettings = await DefaultSetting.findOne({ branch });
  if (!defaultSettings) return packageTerms;

  if (defaultSettings.bankInformation) {
    packageTerms.push({
      title: "Bank Information",
      description: defaultSettings.bankInformation,
    });
  }
  if (defaultSettings.packageTermsConditions) {
    packageTerms.push({
      title: "Package Terms & Conditions",
      description: defaultSettings.packageTermsConditions,
    });
  }

  const inclusionsExclusions = await InclusionExclusion.findOne({ branch });

  if (inclusionsExclusions.importantTipsDescription) {
    packageTerms.push({
      title: "Important Tips",
      description: inclusionsExclusions.importantTipsDescription,
    });
  }
  if (
    inclusionsExclusions.inclusionDescription ||
    inclusionsExclusions.exlusionDescription
  ) {
    packageTerms.push({
      title: "Inclusion & Exclusion",
      description: `<div>${inclusionsExclusions?.inclusionDescription} ${inclusionsExclusions?.exlusionDescription}</div>`,
    });
  }
  return packageTerms;
};

export const addAccommodationCore = async (itinerary, data, day) => {
  const result = accommodationValidator.safeParse(data);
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

  let net = 0,
    gross = 0,
    markup = 0,
    cost = 0;

  if (result.data.price) {
    const priceDetails = calculateSingleAccommodationPrice(
      result.data,
      result.data.price
    );
    net = priceDetails.net;
    gross = priceDetails.gross;
    markup = priceDetails.markup;
    cost = priceDetails.cost;
  }

  dayBuild.accommodation.push({
    ...result.data,
    net,
    gross,
    markup,
    cost,
  });

  const newAccommodation =
    dayBuild.accommodation[dayBuild.accommodation.length - 1];
  const newAccommodationId = newAccommodation._id;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "accommodation"
  );
  if (!priceBuild) {
    priceBuild = {
      category: "accommodation",
      itemList: [newAccommodationId],
      price: {},
    };
    if (result.data.price) {
      priceBuild.price = calculateAccommodationsPrice(
        newAccommodation,
        result.data.price,
        null,
        {
          adult: itinerary.adult,
          child: itinerary.child,
        }
      );
    }
    itinerary.pricing.push(priceBuild);
  } else {
    priceBuild.itemList.push(newAccommodationId);
  }

  if (result.data.price) {
    await recalculateAccommodationPricing(itinerary, result.data.price);
  }

  return { itinerary };
};
export const editAccommodationCore = async (
  itinerary,
  accommodationId,
  data,
  day
) => {
  const result = accommodationValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Accommodation validation failed", result.error.issues),
    };
  }

  const dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    return { error: new Error("Day build not found!") };
  }

  const accommodationFound = dayBuild.accommodation.id(accommodationId);
  if (!accommodationFound) {
    return { error: new Error("Accommodation not found!") };
  }

  let net = 0,
    gross = 0,
    markup = 0,
    cost = 0;
  if (result.data.price) {
    const priceDetails = calculateSingleAccommodationPrice(
      result.data,
      result.data.price
    );
    net = priceDetails.net;
    gross = priceDetails.gross;
    markup = priceDetails.markup;
    cost = priceDetails.cost;
  }

  dayBuild.accommodation = dayBuild.accommodation.map((hotel) =>
    hotel._id.toString() === accommodationId
      ? { ...hotel, ...result.data, net, gross, markup, cost }
      : hotel
  );

  if (result.data.price) {
    await recalculateAccommodationPricing(itinerary, result.data.price);
  }

  return { itinerary };
};

export const addActivityCore = async (itinerary, data, day) => {
  const result = activityValidator.safeParse(data);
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

  let net = 0,
    gross = 0,
    markup = 0,
    cost = 0;

  if (result.data.price) {
    const priceDetails = calculateSingleActivityPrice(
      result.data,
      result.data.price
    );
    net = priceDetails.net;
    gross = priceDetails.gross;
    markup = priceDetails.markup;
    cost = priceDetails.cost;
  }

  dayBuild.activity.push({
    ...result.data,
    net,
    gross,
    markup,
    cost,
  });

  const newActivity = dayBuild.activity[dayBuild.activity.length - 1];
  const newActivityId = newActivity._id;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "activity"
  );
  if (!priceBuild) {
    priceBuild = {
      category: "activity",
      itemList: [newActivityId],
      price: {},
    };

    if (result.data.price) {
      priceBuild.price = calculateActivitiesPrice(
        newActivity,
        result.data.price,
        null,
        {
          adult: itinerary.adult,
          child: itinerary.child,
        }
      );
    }

    itinerary.pricing.push(priceBuild);
  } else {
    priceBuild.itemList.push(newActivityId);
  }

  if (result.data.price) {
    await recalculateActivityPricing(itinerary, result.data.price);
  }

  return { itinerary };
};
export const editActivityCore = async (itinerary, activityId, data, day) => {
  const result = activityValidator.safeParse(data);

  if (!result.success) {
    return {
      error: zodError("Activity validation failed", result.error.issues),
    };
  }

  const dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    return { error: new Error("Day build not found!") };
  }

  const activityFound = dayBuild.activity.id(activityId);
  if (!activityFound) {
    return { error: new Error("Activity not found!") };
  }

  let net = 0,
    gross = 0,
    markup = 0,
    cost = 0;

  if (result.data.price) {
    const priceDetails = calculateSingleActivityPrice(
      result.data,
      result.data.price
    );
    net = priceDetails.net;
    gross = priceDetails.gross;
    markup = priceDetails.markup;
    cost = priceDetails.cost;
  }

  dayBuild.activity = dayBuild.activity.map((activity) =>
    activity._id.toString() === activityId
      ? { ...activity, ...result.data, net, gross, markup, cost }
      : activity
  );

  if (result.data.price) {
    await recalculateActivityPricing(itinerary, result.data.price);
  }

  return { itinerary };
};

export const addTransportCore = async (itinerary, data, day) => {
  const result = transportValidator.safeParse(data);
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

  let net = 0,
    gross = 0,
    markup = 0,
    cost = 0;

  if (result.data.price) {
    const priceDetails = calculateSingleTransportPrice(
      result.data,
      result.data.price
    );
    net = priceDetails.net;
    gross = priceDetails.gross;
    markup = priceDetails.markup;
    cost = priceDetails.cost;
  }

  dayBuild.transport.push({
    ...result.data,
    net,
    gross,
    markup,
    cost,
  });

  const newTransport = dayBuild.transport[dayBuild.transport.length - 1];
  const newTransportId = newTransport._id;

  let priceBuild = itinerary.pricing.find(
    ({ category }) => category === "transport"
  );
  if (!priceBuild) {
    priceBuild = {
      category: "transport",
      itemList: [newTransportId],
      price: {},
    };
    if (result.data.price) {
      priceBuild.price = calculateTransportsPrice(
        newTransport,
        result.data.price,
        null,
        {
          adult: itinerary.adult,
          child: itinerary.child,
        }
      );
    }
    itinerary.pricing.push(priceBuild);
  } else {
    priceBuild.itemList.push(newTransportId);
  }

  if (result.data.price) {
    await recalculateTransportPricing(itinerary, result.data.price);
  }

  return { itinerary };
};
export const editTransportCore = async (itinerary, transportId, data, day) => {
  const result = transportValidator.safeParse(data);

  if (!result.success) {
    return {
      error: zodError("Transport validation failed", result.error.issues),
    };
  }

  const dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    return { error: new Error("Day build not found!") };
  }

  const transportFound = dayBuild.transport.id(transportId);
  if (!transportFound) {
    return { error: new Error("Transport not found!") };
  }

  let net = 0,
    gross = 0,
    markup = 0,
    cost = 0;

  if (result.data.price) {
    const priceDetails = calculateSingleTransportPrice(
      result.data,
      result.data.price
    );
    net = priceDetails.net;
    gross = priceDetails.gross;
    markup = priceDetails.markup;
    cost = priceDetails.cost;
  }

  dayBuild.transport = dayBuild.transport.map((transport) =>
    transport._id.toString() === transportId
      ? {
          ...transport,
          ...result.data,
          net,
          gross,
          markup,
          cost,
        }
      : transport
  );

  if (result.data.price) {
    await recalculateTransportPricing(itinerary, result.data.price);
  }

  return { itinerary };
};

export const addInsuranceCore = async (itinerary, data, day) => {
  const result = insuranceValidator.safeParse(data);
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

  const insuranceData = {
    ...result.data,
    net: 0,
    gross: 0,
    markup: 0,
    cost: 0,
  };

  dayBuild.insurance.push(insuranceData);

  const newInsurance = dayBuild.insurance[dayBuild.insurance.length - 1];
  const newInsuranceId = newInsurance._id;

  let insurancePricing = itinerary.pricing.find(
    ({ category }) => category === "insurance"
  );
  if (!insurancePricing) {
    insurancePricing = {
      category: "insurance",
      itemList: [newInsuranceId],
      price: {},
    };
    itinerary.pricing.push(insurancePricing);
  } else {
    insurancePricing.itemList.push(newInsuranceId);
  }

  return { itinerary };
};
export const editInsuranceCore = async (itinerary, insuranceId, data, day) => {
  const result = insuranceValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Insurance validation failed", result.error.issues),
    };
  }

  const dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    return { error: new Error("Day build not found!") };
  }

  const insuranceFound = dayBuild.insurance.id(insuranceId);
  if (!insuranceFound) {
    return { error: new Error("Insurance not found!") };
  }

  const updatedInsuranceData = {
    ...result.data,
  };

  dayBuild.insurance = dayBuild.insurance.map((insurance) =>
    insurance._id.toString() === insuranceId
      ? { ...insurance, ...updatedInsuranceData }
      : insurance
  );

  return { itinerary };
};

export const addFlightCore = async (itinerary, data, day) => {
  const result = flightValidator.safeParse(data);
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

  const flightData = {
    ...result.data,
    net: 0,
    gross: 0,
    markup: 0,
    cost: 0,
  };

  dayBuild.flight.push(flightData);

  const newFlight = dayBuild.flight[dayBuild.flight.length - 1];
  const newFlightId = newFlight._id;

  let flightPricing = itinerary.pricing.find(
    ({ category }) => category === "flight"
  );
  if (!flightPricing) {
    flightPricing = {
      category: "flight",
      itemList: [newFlightId],
      price: {},
    };
    itinerary.pricing.push(flightPricing);
  } else {
    flightPricing.itemList.push(newFlightId);
  }

  return { itinerary };
};
export const editFlightCore = async (itinerary, flightId, data, day) => {
  const result = flightValidator.safeParse(data);
  if (!result.success) {
    return {
      error: zodError("Flight validation failed", result.error.issues),
    };
  }

  const dayBuild = itinerary.build.find((b) => b.day === day);
  if (!dayBuild) {
    return { error: new Error("Day build not found!") };
  }

  const flightFound = dayBuild.flight.id(flightId);
  if (!flightFound) {
    return { error: new Error("Flight not found!") };
  }

  const updatedFlightData = {
    ...result.data,
  };

  dayBuild.flight = dayBuild.flight.map((flight) =>
    flight._id.toString() === flightId
      ? { ...flight, ...updatedFlightData }
      : flight
  );

  return { itinerary };
};
