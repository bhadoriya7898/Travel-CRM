import asyncHandler from "express-async-handler";
import {
  addClientValidator,
  editClientValidator,
} from "../../validators/client.validate.js";
import { zodError } from "../../utils/zodError.js";
import { clientSchema } from "../../models/Client/client.js";
import { querySchema } from "../../models/Query/query.js";
import { getClientDetails } from "../../services/clientDetails.service.js";

export const createClient = asyncHandler(async (req, res, next) => {
  const Client = await req.getTenantModel("Client", clientSchema);
  const branch = req.body.branch;
  if (!branch) {
    throw new Error("Branch is required to add client !");
  }
  const clientData = {
    ...req.body,
    user: req.userAuth?._id?.toString(),
    branch,
  };
  const result = addClientValidator.safeParse(clientData);
  if (!result.success) {
    next(zodError("Client valiadtion error !", result.error));
    return;
  }
  const client = await Client.create(result.data);
  if (!client) {
    throw new Error("Failed to create client !");
  }
  res
    .status(201)
    .json({ success: true, message: "Client create successfully !", client });
});

export const getClients = asyncHandler(async (req, res, next) => {
  const Client = await req.getTenantModel("Client", clientSchema);
  if (req?.userAuth?.userType === "admin") {
    const clients = await Client.find()
      .populate({
        path: "user",
        model: "User",
        select: "_id role firstName lastName branch",
        populate: {
          path: "role",
          model: "Role",
        },
      })
      .populate({
        path: "user",
        model: "User",
        select: "_id role firstName lastName branch",
        populate: {
          path: "branch",
          model: "Branch",
        },
      });
    res.json({
      success: true,
      message: "Clients fetched successfully !",
      clients,
    });
  } else {
    const allowedRoleIds = req.allowedRoles.map((role) => role._id.toString());
    const branch = req.userAuth.branch;
    const currentUserId = req.userAuth._id;
    const clients = await Client.find({
      branch,
      $or: [{ user: currentUserId }, { "user.role": { $in: allowedRoleIds } }],
    })
      .populate({
        path: "user",
        match: { role: { $in: allowedRoleIds } },
        select: "_id role firstName lastName branch",
      })
      .exec();

    const filteredClients = clients.filter((client) => client.user !== null);

    res.json({
      success: true,
      message: "Clients fetched successfully !",
      clients: filteredClients,
    });
  }
});
export const getClientById = asyncHandler(async (req, res) => {
  const Client = await req.getTenantModel("Client", clientSchema);
  const Query = await req.getTenantModel("Query", querySchema);
  const { clientId } = req.params;
  const client = await Client.findById(clientId);
  if (!client) {
    throw new Error("Client not found !");
  }
  const clientDetails = await getClientDetails(clientId, Query);
  res.json({
    success: true,
    message: "Client fetched successfully !",
    client,
    clientDetails,
  });
});

export const editClient = asyncHandler(async (req, res, next) => {
  const Client = await req.getTenantModel("Client", clientSchema);
  const { clientId } = req.params;
  const result = editClientValidator.safeParse(req.body);
  if (!result.success) {
    next(zodError("Client valiadtion error !", result.error));
    return;
  }
  const client = await Client.findByIdAndUpdate(clientId, result.data, {
    new: true,
    runValidators: true,
  });
  if (!client) {
    throw new Error("Failed to update client !");
  }
  res
    .status(201)
    .json({ success: true, message: "Client updated successfully !", client });
});
