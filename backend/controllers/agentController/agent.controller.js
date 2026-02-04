import asyncHandler from "express-async-handler";
import { agentSchema } from "../../models/Agent/agent.js";
import { querySchema } from "../../models/Query/query.js";
import { getClientDetails } from "../../services/clientDetails.service.js";

export const getAgents = asyncHandler(async (req, res) => {
  const Agent = await req.getTenantModel("Agent", agentSchema);
  if (req?.userAuth?.userType === "admin") {
    const agents = await Agent.find()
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
      message: "Agents fetched successfully !",
      agents,
    });
  } else {
    const allowedRoleIds = req.allowedRoles.map((role) => role._id.toString());
    const branch = req.userAuth.branch;
    const currentUserId = req.userAuth._id;

    const agents = await Agent.find({
      branch,
      $or: [{ user: currentUserId }, { "user.role": { $in: allowedRoleIds } }],
    })
      .populate({
        path: "user",
        match: { role: { $in: allowedRoleIds } },
        select: "_id role firstName lastName branch",
      })
      .exec();

    res.json({
      success: true,
      message: "Agents fetched successfully !",
      agents,
    });
  }
});

export const getAgentById = asyncHandler(async (req, res) => {
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Query = await req.getTenantModel("Query", querySchema);
  const { agentId } = req.params;
  const agent = await Agent.findById(agentId);
  if (!agent) {
    throw new Error("Agent not found !");
  }
  const agentDetails = await getClientDetails(agentId, Query);
  res.json({
    success: true,
    message: "Agent fetched successfully !",
    agent,
    agentDetails,
  });
});
