import asyncHandler from "express-async-handler";

import { itinerarySchema } from "../../models/Itinerary/itinerary.js";
import {
  addAccommodationCore,
  addActivityCore,
  addFlightCore,
  addInsuranceCore,
  addTransportCore,
  editAccommodationCore,
  editActivityCore,
  editFlightCore,
  editInsuranceCore,
  editTransportCore,
} from "../../services/itinerary/build/build.service.js";

export const addAccommodation = asyncHandler(async (req, res, next) => {
  try {
    const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

    const { itineraryId } = req.params;
    const { data, day, insertionType } = req.body;

    const itinerary = await Itinerary.findById(itineraryId);
    if (!itinerary) throw new Error("Itinerary not found");

    const { itinerary: updatedItinerary, error } = await addAccommodationCore(
      itinerary,
      { ...data, insertionType },
      day
    );
    if (error) return next(error);

    await updatedItinerary.save();

    res.status(201).json({
      success: true,
      message: "Accommodation added successfully!",
      itinerary: updatedItinerary,
    });
  } catch (error) {
    next(error);
  }
});

export const editAccommodation = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, accommodationId } = req.params;
  const { data, day } = req.body;

  if (!itineraryId || !accommodationId)
    throw new Error("ItineraryId and AccommodationId are required!");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found!");

  const { itinerary: updatedItinerary, error } = await editAccommodationCore(
    itinerary,
    accommodationId,
    data,
    day
  );
  if (error) return next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Accommodation updated successfully!",
    itinerary: updatedItinerary,
  });
});

export const addActivity = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId } = req.params;
  if (!itineraryId) throw new Error("Itinerary id is required !");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { data, day, insertionType } = req.body;

  const { itinerary: updatedItinerary, error } = await addActivityCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Activity added successfully!",
    itinerary: updatedItinerary,
  });
});

export const editActivity = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, activityId } = req.params;
  const { data, day } = req.body;

  if (!itineraryId || !activityId) {
    throw new Error("ItineraryId and ActivityId are required!");
  }

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    throw new Error("Itinerary not found!");
  }

  const { itinerary: updatedItinerary, error } = await editActivityCore(
    itinerary,
    activityId,
    data,
    day
  );

  if (error) return next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Activity updated successfully!",
    itinerary: updatedItinerary,
  });
});

export const addTransport = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId } = req.params;
  if (!itineraryId) throw new Error("Itinerary not found !");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { data, day, insertionType } = req.body;
  const { itinerary: updatedItinerary, error } = await addTransportCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Transport added successfully",
    itinerary: updatedItinerary,
  });
});

export const editTransport = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, transportId } = req.params;
  const { data, day } = req.body;

  if (!itineraryId || !transportId || !data || !day) {
    throw new Error("ItineraryId, transportId, data and day are required!");
  }

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    throw new Error("Itinerary not found!");
  }

  const result = await editTransportCore(itinerary, transportId, data, day);

  if (result.error) {
    throw result.error;
  }

  await itinerary.save();

  res.status(200).json({
    success: true,
    message: "Transport updated successfully",
    itinerary: result.itinerary,
  });
});

export const addInsurance = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId } = req.params;
  if (!itineraryId) throw new Error("Itinerary id is required !");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { data, day, insertionType } = req.body;
  const { itinerary: updatedItinerary, error } = await addInsuranceCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Insurance added successfully",
    itinerary: updatedItinerary,
  });
});

export const editInsurance = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, insuranceId } = req.params;
  const { data, day } = req.body;

  if (!itineraryId || !insuranceId || !data || !day)
    throw new Error("ItineraryId,InsuranceId,data and day is required");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } = await editInsuranceCore(
    itinerary,
    insuranceId,
    data,
    day
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Insurance edited successfully",
    itinerary: updatedItinerary,
  });
});

export const addFlight = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId } = req.params;
  if (!itineraryId) throw new Error("Itinerary id is required !");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { data, day, insertionType } = req.body;
  const { itinerary: updatedItinerary, error } = await addFlightCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Flight added successfully",
    itinerary: updatedItinerary,
  });
});

export const editFlight = asyncHandler(async (req, res, next) => {
  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);

  const { itineraryId, flightId } = req.params;
  const { data, day } = req.body;

  if (!itineraryId || !flightId || !data || !day)
    throw new Error("ItineraryId,flightId,data and day is required");

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) throw new Error("Itinerary not found !");

  const { itinerary: updatedItinerary, error } = await editFlightCore(
    itinerary,
    flightId,
    data,
    day
  );
  if (error) next(error);

  await updatedItinerary.save();

  res.status(201).json({
    success: true,
    message: "Flight edited successfully",
    itinerary: updatedItinerary,
  });
});
