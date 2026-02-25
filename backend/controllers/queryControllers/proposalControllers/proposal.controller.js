import { itinerarySchema } from "../../../models/Itinerary/itinerary.js";
import { querySchema } from "../../../models/Query/query.js";
import { userSchema } from "../../../models/User/user.js";
import asyncHandler from "express-async-handler";
import { addPostSalesSuppliers } from "../supplierControllers/supplier.controller.js";

export const insertProposalIntoQuery = asyncHandler(async (req, res) => {
  const { _id, itineraryId } = req.body;
  if (!_id || !itineraryId) {
    throw new Error("Both ids are required !");
  }

  const Itinerary = await req.getTenantModel("Itinerary", itinerarySchema);
  const Query = await req.getTenantModel("Query", querySchema);

  const itinerary = await Itinerary.findById(itineraryId);
  if (!itinerary) {
    throw new Error("Itinerary not found !");
  }
  const query = await Query.findByIdAndUpdate(
    _id,
    {
      $push: {
        proposals: { itinerary: itinerary },
      },
    },
    { new: true, runValidators: true }
  );

  const proposal = query.proposals[query.proposals.length - 1];

  res.status(201).json({
    success: true,
    message: "Itinerary added successfully !",
    query,
    proposalId: proposal._id,
  });
});

export const confirmItinerary = asyncHandler(async (req, res) => {
  const { _id, proposalId } = req.body;
  if (!_id || !proposalId) {
    throw new Error("Query id and proposal id is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  const alreadyConfirmed = query.proposals.find(
    (prop) => prop.confirmed === true
  );
  if (alreadyConfirmed) {
    throw new Error("One itinerary is already been confirmed !");
  }
  const proposalFound = query.proposals.find(
    (prop) => prop._id.toString() === proposalId
  );
  if (!proposalFound) {
    throw new Error("Proposal not found !");
  }
  query.proposals = query.proposals.map((prop) =>
    prop._id.toString() === proposalId ? { ...prop, confirmed: true } : prop
  );
  query.status = "confirmed";
  query.billings.push({
    amount: proposalFound.itinerary?.priceDetails?.finalPrice,
  });
  await query.save();

  //! Add Supplier details in post sale supplier
  // Note: addPostSalesSuppliers might need refactoring too if it accesses DB directly
  // For now, passing req to it if possible or checking its implementation
  const postSalesSupplier = await addPostSalesSuppliers(query._id, req); 
  res.status(201).json({
    success: true,
    message: "Itinerary confirmed successfully !",
    query,
    postSalesSupplier,
  });
});

export const getProposal = asyncHandler(async (req, res) => {
  const { queryId, proposalId } = req.params;
  if (!queryId || !proposalId)
    throw new Error("Missing required fields. (queryId, proposalId)");

  const Query = await req.getTenantModel("Query", querySchema);
  const User = await req.getTenantModel("User", userSchema);

  const queryDoc = await Query.findById(queryId)
    .populate({
      path: "user",
      model: User,
      select: "firstName lastName email mobile",
    })
    .lean();
  if (!queryDoc) throw new Error("Query not found!");

  const proposal = queryDoc.proposals.find(
    ({ _id }) => _id.toString() === proposalId
  );
  if (!proposal) throw new Error("Proposal not found!");

  res.status(200).json({
    success: true,
    message: "Proposal fetched successfully!",
    proposal: { ...proposal, user: queryDoc.user },
  });
});
