import asyncHandler from "express-async-handler";
import { querySchema } from "../../../models/Query/query.js";
import {
  updateAccommodationPriceCore,
  updateActivityPriceCore,
  updateExtraMarkupCore,
  updateFlightPriceCore,
  updateInsurancePriceCore,
  updateTaxAndDiscountCore,
  updateTransportPriceCore,
} from "../../../services/itinerary/price/price.service.js";
import { SERVICE_TYPES } from "../../../utils/constants.js";

export const updateAccommodationProposalPrice = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId, accommodationId } = req.params;
    const { data, day, markup } = req.body;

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
    const { itinerary: updatedItinerary, error } =
      await updateAccommodationPriceCore(
        itinerary,
        accommodationId,
        data,
        day,
        markup
      );
    if (error) next(error);
    proposal.itinerary = updatedItinerary;

    query.markModified("proposals");

    await query.save();

    res.status(201).json({
      success: true,
      message: "Accommodation price updated successfully to proposal itinerary",
      proposal,
    });
  }
);

export const updateActivityProposalPrice = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId, activityId } = req.params;
    const { data, day, markup } = req.body;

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
    const { itinerary: updatedItinerary, error } =
      await updateActivityPriceCore(itinerary, activityId, data, day, markup);
    if (error) next(error);
    proposal.itinerary = updatedItinerary;

    query.markModified("proposals");

    await query.save();

    res.status(201).json({
      success: true,
      message: "Activity price updated successfully to proposal itinerary",
      proposal,
    });
  }
);

export const updateTransportProposalPrice = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId, transportId } = req.params;
    const { data, day, markup } = req.body;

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
    const { itinerary: updatedItinerary, error } =
      await updateTransportPriceCore(itinerary, transportId, data, day, markup);
    if (error) next(error);
    proposal.itinerary = updatedItinerary;

    query.markModified("proposals");

    await query.save();

    res.status(201).json({
      success: true,
      message: "Transport price updated successfully to proposal itinerary",
      proposal,
    });
  }
);

export const updateInsuranceProposalPrice = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId, insuranceId } = req.params;
    const { data, day, markup } = req.body;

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
    const { itinerary: updatedItinerary, error } =
      await updateInsurancePriceCore(itinerary, insuranceId, data, day, markup);

    if (error) return next(error);

    proposal.itinerary = updatedItinerary;

    query.markModified("proposals");

    await query.save();

    res.status(201).json({
      success: true,
      message: "Insurance price updated successfully to proposal itinerary",
      proposal,
    });
  }
);

export const updateFlightProposalPrice = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId, flightId } = req.params;
    const { data, day, markup } = req.body;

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
    const { itinerary: updatedItinerary, error } = await updateFlightPriceCore(
      itinerary,
      flightId,
      data,
      day,
      markup
    );

    if (error) return next(error);

    proposal.itinerary = updatedItinerary;

    query.markModified("proposals");

    await query.save();

    res.status(201).json({
      success: true,
      message: "Flight price updated successfully to proposal itinerary",
      proposal,
    });
  }
);

export const updateTaxAndDiscountProposal = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId } = req.params;
    const { type, action, tax, discountPercentage } = req.body;

    if (!queryId || !proposalId) {
      return res.status(400).json({
        success: false,
        message: "Query ID and Proposal ID are required!",
      });
    }

    if (type !== "all" && !SERVICE_TYPES.includes(type)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid service type!" });
    }

    if (!["apply_tax", "apply_discount"].includes(action)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid action type!" });
    }

    if (action === "apply_tax") {
      if (!tax || typeof tax !== "object" || tax.percentage == null) {
        return res.status(400).json({
          success: false,
          message: "Valid tax object with percentage is required!",
        });
      }
    }

    if (action === "apply_discount") {
      if (discountPercentage == null || isNaN(discountPercentage)) {
        return res.status(400).json({
          success: false,
          message: "Valid discount percentage is required!",
        });
      }
    }

    const Query = await req.getTenantModel("Query", querySchema);

    const query = await Query.findById(queryId);
    if (!query) {
      return res.status(404).json({
        success: false,
        message: "Query not found",
      });
    }

    const proposal = query.proposals.find(
      (p) => p._id.toString() === proposalId
    );
    if (!proposal) {
      return res.status(404).json({
        success: false,
        message: "Proposal not found",
      });
    }

    const itinerary = proposal.itinerary;
    if (!itinerary) {
      return res.status(404).json({
        success: false,
        message: "Itinerary not found in proposal",
      });
    }

    const { itinerary: updatedItinerary, error } =
      await updateTaxAndDiscountCore(
        itinerary,
        type,
        action,
        tax,
        discountPercentage
      );

    if (error || !updatedItinerary) {
      return next(error || new Error("Failed to update proposal itinerary"));
    }

    proposal.itinerary = updatedItinerary;
    query.markModified("proposals");

    await query.save();

    return res.status(200).json({
      success: true,
      message:
        action === "apply_tax"
          ? `Tax for ${type} updated successfully in proposal!`
          : action === "apply_discount"
          ? `Discount for ${type} updated successfully in proposal!`
          : `Extra markup updated successfully in proposal!`,
      proposal,
    });
  }
);

export const updateExtraMarkupProposal = asyncHandler(
  async (req, res, next) => {
    const { queryId, proposalId } = req.params;
    const { extraMarkup } = req.body;

    if (isNaN(extraMarkup)) {
      throw new Error("Extra markup is invalid!");
    }

    const Query = await req.getTenantModel("Query", querySchema);

    const query = await Query.findById(queryId);
    if (!query) {
      return next(new Error("Query not found"));
    }

    const proposal = query.proposals.find(
      (p) => p._id.toString() === proposalId
    );
    if (!proposal) {
      return next(new Error("Proposal not found"));
    }

    const itinerary = proposal.itinerary;
    if (!itinerary) {
      return next(new Error("Itinerary not found in proposal"));
    }

    const { itinerary: updatedItinerary, error } = await updateExtraMarkupCore(
      itinerary,
      extraMarkup
    );

    if (error || !updatedItinerary)
      return next(error || "Failed to updated proposal itinerary");

    proposal.itinerary = updatedItinerary;
    query.markModified("proposals");

    await query.save();

    res.status(200).json({
      success: true,
      message: `Extra markup updated successfully in proposal`,
      proposal,
    });
  }
);
