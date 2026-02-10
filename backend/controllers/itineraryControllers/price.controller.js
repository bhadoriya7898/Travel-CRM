import asyncHandler from "express-async-handler";
import { itinerarySchema } from "../../models/Itinerary/itinerary.js";
import {
  updateAccommodationPriceCore,
  updateActivityPriceCore,
  updateExtraMarkupCore,
  updateFlightPriceCore,
  updateInsurancePriceCore,
  updateTaxAndDiscountCore,
  updateTransportPriceCore,
} from "../../services/itinerary/price/price.service.js";
import { SERVICE_TYPES } from "../../utils/constants.js";

export const updateAccommodationPrice = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, accommodationId } = req.params;
  if (!itineraryId || !accommodationId)
    throw new Error("itinerary id and accommodation id is required !");

  const { day, data, markup } = req.body;

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } =
    await updateAccommodationPriceCore(
      itinerary,
      accommodationId,
      data,
      day,
      markup
    );
  if (error) next(error);

  await updatedItinerary.save();
  res.status(201).json({
    success: true,
    message: "Accommodation price updated successfully",
    itinerary: updatedItinerary,
  });
});

export const updateActivityPrice = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, activityId } = req.params;
  if (!itineraryId || !activityId)
    throw new Error("itinerary id and activity id is required !");

  const { day, data, markup } = req.body;

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } = await updateActivityPriceCore(
    itinerary,
    activityId,
    data,
    day,
    markup
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Activity price updated successfully",
    itinerary: updatedItinerary,
  });
});

export const updateTransportPrice = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, transportId } = req.params;
  if (!itineraryId || !transportId)
    throw new Error("itinerary id and transport id is required !");

  const { day, data, markup } = req.body;

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } = await updateTransportPriceCore(
    itinerary,
    transportId,
    data,
    day,
    markup
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Transport price updated successfully",
    itinerary: updatedItinerary,
  });
});

export const updateInsurancePrice = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, insuranceId } = req.params;
  if (!itineraryId || !insuranceId)
    throw new Error("itinerary id and insurance id is required !");

  const { day, data, markup } = req.body;

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } = await updateInsurancePriceCore(
    itinerary,
    insuranceId,
    data,
    day,
    markup
  );
  if (error) return next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Insurance price updated successfully",
    itinerary: updatedItinerary,
  });
});

export const updateFlightPrice = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, flightId } = req.params;
  if (!itineraryId || !flightId)
    throw new Error("itinerary id and flight id is required !");

  const { day, data, markup } = req.body;

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } = await updateFlightPriceCore(
    itinerary,
    flightId,
    data,
    day,
    markup
  );

  if (error) return next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Flight price updated successfully",
    itinerary: updatedItinerary,
  });
});

export const updateTaxAndDiscount = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId } = req.params;

  if (!itineraryId) {
    return res
      .status(400)
      .json({ success: false, message: "Itinerary ID is required!" });
  }

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    return res
      .status(404)
      .json({ success: false, message: "Itinerary not found!" });
  }

  const { type, action, tax, discountPercentage } = req.body;

  if (!SERVICE_TYPES.includes(type)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid service type!" });
  }

  if (action === "apply_tax") {
    if (!tax || typeof tax !== "object" || !tax.percentage) {
      return res
        .status(400)
        .json({ success: false, message: "Valid Tax object is required!" });
    }
  } else if (action === "apply_discount") {
    if (discountPercentage == null || isNaN(discountPercentage)) {
      return res.status(400).json({
        success: false,
        message: "Valid Discount percentage is required!",
      });
    }
  } else {
    return res
      .status(400)
      .json({ success: false, message: "Invalid action type!" });
  }

  const { itinerary: updatedItinerary, error } = await updateTaxAndDiscountCore(
    itinerary,
    type,
    action,
    tax,
    discountPercentage
  );

  if (error) {
    return next(error);
  }

  updatedItinerary.markModified("pricing");
  await updatedItinerary.save();

  res.status(200).json({
    success: true,
    message: `${
      action === "apply_tax" ? "Tax" : "Discount"
    } updated successfully for ${type}!`,
    itinerary: updatedItinerary,
  });
});

export const updateExtraMarkup = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId } = req.params;

  if (!itineraryId) {
    return res
      .status(400)
      .json({ success: false, message: "Itinerary ID is required!" });
  }

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    return res
      .status(404)
      .json({ success: false, message: "Itinerary not found!" });
  }

  const { extraMarkup } = req.body;
  if (isNaN(extraMarkup)) {
    return res
      .status(400)
      .json({ success: true, message: "Extra markup value is invalid !" });
  }
  const { itinerary: updatedItinerary, error } = await updateExtraMarkupCore(
    itinerary,
    extraMarkup
  );

  if (error) next(error);

  updatedItinerary.markModified("pricing");
  updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Extra markup updated successfully !",
    itinerary,
  });
});
