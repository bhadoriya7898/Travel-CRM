import asyncHandler from "express-async-handler";
import { destinationSchema } from "../../models/AdminSettings/destination.js";
import { branchSchema } from "../../models/Branch/branch.js";
import {
  parseExcelToJson,
  restrucutreDestinationsData,
} from "../../utils/parseExcelToJson.js";

export const addDestination = asyncHandler(async (req, res) => {
  const Destination = await req.getTenantModel("Destination", destinationSchema);
  const { name, branch } = req.body;

  if (!name || !branch) {
    throw new Error("Name & Branch is required !");
  }
  const destinationExistInBranch = await Destination.findOne({ name, branch });
  if (destinationExistInBranch) {
    throw new Error("Destination already exists !");
  }
  const destination = await Destination.create({ name, branch });

  res.status(201).json({
    success: true,
    message: "Destination created successfully !",
    destination,
  });
});

export const editDestination = asyncHandler(async (req, res) => {
  const Destination = await req.getTenantModel("Destination", destinationSchema);
  const { name, _id } = req.body;
  if (!name || !_id) throw new Error("Name and destinationId is required !");

  const destinationExist = await Destination.findByIdAndUpdate(
    _id,
    {
      name: name,
    },
    { new: true, runValidators: true }
  );
  if (!destinationExist) {
    throw new Error("Failed to updated destination");
  }

  res.status(201).json({
    success: true,
    message: "Destination updated successfully !",
    updatedDestination: destinationExist,
  });
});

export const getDestinations = asyncHandler(async (req, res) => {
  const Destination = await req.getTenantModel("Destination", destinationSchema);
  await req.getTenantModel("Branch", branchSchema);

  console.log("getDestinations: UserType:", req?.userAuth?.userType);
  console.log("getDestinations: DB URI:", req?.tenant?.dbUri);

  if (req?.userAuth?.userType === "admin") {
    const destinations = await Destination.find().populate({
      path: "branch",
      model: "Branch",
    });
    console.log("getDestinations: Found count:", destinations.length);
    res.json({
      success: true,
      message: "All destinations fetched successfully !",
      destinations,
    });
  } else {
    const branch = req?.userAuth?.branch;
    const destinations = await Destination.find({ branch }).populate({
      path: "branch",
      model: "Branch",
    });
    res.json({
      success: true,
      message: "Destinations fetched successfully !",
      destinations,
    });
  }
});

export const getDestinationsByBranch = asyncHandler(async (req, res) => {
  const Destination = await req.getTenantModel("Destination", destinationSchema);
  // Branch schema validation might be tricky if cross-db, so skipping populate for now
  // await req.getTenantModel("Branch", branchSchema); 

  const { branch } = req.params;
  if (!branch) {
    throw new Error("Branch is required !");
  }

  // Simple find by branch ID. 
  // If branch ID matches the one in DB, it will return the destination.
  const destinations = await Destination.find({ branch });

  res.json({
    success: true,
    message: "Destinations fetched successfully !",
    destinations,
  });
});

export const addDestinationsByExcel = asyncHandler(async (req, res) => {
  const Destination = await req.getTenantModel("Destination", destinationSchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);

  if (!req.file || !req.file.buffer) {
    throw new Error("File not found. Please reupload !");
  }
  const { branchId } = req.params;
  const branchExist = await Branch.findById(branchId);
  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }

  const jsonData = parseExcelToJson(req.file.buffer);
  const parsedData = restrucutreDestinationsData(jsonData, branchExist._id);
  const destinations = await Destination.create(parsedData);

  res.json({
    success: true,
    message: "Destinations added successfully !",
    destinations,
  });
});

export const deleteDestination = asyncHandler(async (req, res) => {
  const Destination = await req.getTenantModel("Destination", destinationSchema);

  if (!req.body._id) {
    throw new Error("Id not found !");
  }
  await Destination.findByIdAndDelete(req.body._id);
  res
    .status(204)
    .json({ success: true, message: "Destination deleted successfully !" });
});
