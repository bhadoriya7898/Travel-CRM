import { querySchema } from "../../../models/Query/query.js";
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
} from "../../../services/itinerary/build/build.service.js";
import asyncHandler from "express-async-handler";

export const addAccommodationProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { data, day, insertionType } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }

  const { itinerary: updatedItinerary, error } = await addAccommodationCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Accommodation added successfully to proposal itinerary!",
    proposal,
    updatedItinerary,
  });
});
export const editAccommodationProposal = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId, accommodationId } = req.params;
    const { data, day } = req.body;

    const Query = await req.getTenantModel("Query", querySchema);

    const query = await Query.findById(queryId);
    if (!query) {
      return next(new Error("Query not found"));
    }

    const proposal = query.proposals.find(
      (proposal) => proposalId === proposal._id.toString()
    );
    if (!proposal) {
      return next(new Error("Proposal not found"));
    }

    const itinerary = proposal.itinerary;
    if (!itinerary) {
      return next(new Error("Itinerary not found in proposal"));
    }
    const { itinerary: updatedItinerary, error } = await editAccommodationCore(
      itinerary,
      accommodationId,
      { ...data },
      day
    );
    if (error) return next(error);

    proposal.itinerary = updatedItinerary;

    query.markModified("proposals");

    await query.save();

    res.status(201).json({
      success: true,
      message: "Accommodation updated successfully to proposal itinerary",
      proposal,
    });
  }
);

export const addActivityProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { data, day, insertionType } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }

  const { itinerary: updatedItinerary, error } = await addActivityCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Activity added successfully to proposal itinerary",
    proposal,
  });
});
export const editActivityProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId, activityId } = req.params;
  const { data, day } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }
  const { itinerary: updatedItinerary, error } = await editActivityCore(
    itinerary,
    activityId,
    { ...data },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Activity updated successfully to proposal itinerary",
    proposal,
  });
});

export const addTransportProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { data, day, insertionType } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }

  const { itinerary: updatedItinerary, error } = await addTransportCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Transport added successfully to proposal itinerary",
    proposal,
  });
});
export const editTransportProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId, transportId } = req.params;
  const { data, day } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }
  const { itinerary: updatedItinerary, error } = await editTransportCore(
    itinerary,
    transportId,
    { ...data },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Transport updated successfully to proposal itinerary",
    proposal,
  });
});

export const addInsuranceProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { data, day, insertionType } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }

  const { itinerary: updatedItinerary, error } = await addInsuranceCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Insurance added successfully to proposal itinerary",
    proposal,
  });
});
export const editInsuranceProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId, insuranceId } = req.params;
  const { data, day } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }
  const { itinerary: updatedItinerary, error } = await editInsuranceCore(
    itinerary,
    insuranceId,
    { ...data },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Insurance updated successfully to proposal itinerary",
    proposal,
  });
});

export const addFlightProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId } = req.params;
  const { data, day, insertionType } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }

  const { itinerary: updatedItinerary, error } = await addFlightCore(
    itinerary,
    { ...data, insertionType },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Flight added successfully to proposal itinerary",
    proposal,
  });
});
export const editFlightProposal = asyncHandler(async (req, res, next) => {
  const { queryId, proposalId, flightId } = req.params;
  const { data, day } = req.body;

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(queryId);
  if (!query) {
    return next(new Error("Query not found"));
  }

  const proposal = query.proposals.find(
    (proposal) => proposalId === proposal._id.toString()
  );
  if (!proposal) {
    return next(new Error("Proposal not found"));
  }

  const itinerary = proposal.itinerary;
  if (!itinerary) {
    return next(new Error("Itinerary not found in proposal"));
  }
  const { itinerary: updatedItinerary, error } = await editFlightCore(
    itinerary,
    flightId,
    { ...data },
    day
  );
  if (error) return next(error);

  proposal.itinerary = updatedItinerary;

  query.markModified("proposals");

  await query.save();

  res.status(201).json({
    success: true,
    message: "Insurance updated successfully to proposal itinerary",
    proposal,
  });
});
