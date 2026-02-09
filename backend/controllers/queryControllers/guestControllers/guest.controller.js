import { querySchema } from "../../../models/Query/query.js";
import asyncHandler from "express-async-handler";
import { getImagePath } from "../../../utils/getImagePath.js";

export const addGuestDetails = asyncHandler(async (req, res) => {
  const { _id, firstName, lastName, gender, dateOfBirth, marriageAnniversary } =
    req.body;
  if (!_id) {
    throw new Error("Id is required !");
  }
  if (!firstName || !lastName || !gender || !dateOfBirth) {
    throw new Error("All fields are required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  query.guestDetails.push({
    firstName,
    lastName,
    gender,
    dateOfBirth,
    marriageAnniversary,
    documents: {},
  });
  await query.save();
  res
    .status(201)
    .json({ success: true, message: "Guest added successfully !", query });
});

export const editGuestDetails = asyncHandler(async (req, res) => {
  const { _id, guestId, ...guestDetails } = req.body;
  if (!_id || !guestId) {
    throw new Error("guest id & query id is not required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query is not found !");
  }
  query.guestDetails = query.guestDetails.map((guest) =>
    guest._id?.toString() === guestId ? { ...guest, ...guestDetails } : guest
  );
  await query.save();
  res.status(201).json({
    success: true,
    message: "Guest details updated successfully !",
    query,
  });
});

export const updateGuestDocuments = asyncHandler(async (req, res) => {
  if (!req.files) {
    throw new Error("File uploads failed !");
  }
  const { _id, guestId } = req.body;
  if (!_id || !guestId) {
    throw new Error("File uploads failed !");
  }
  const documents = {};
  Object.entries(req.files).forEach(([key, value]) => {
    documents[key] = getImagePath(value[0].filename);
  });

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findById(_id);
  query.guestDetails = query.guestDetails.map((guest) => {
    if (guest._id?.toString() === guestId) {
      guest["documents"] = { ...guest?.documents, ...documents };
      return guest;
    }
    return guest;
  });

  await query.save();

  res.status(201).json({
    success: true,
    message: "Guest documents updated successfully !",
    query,
  });
});
