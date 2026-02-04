import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  getAgentById,
  getAgents,
} from "../../controllers/agentController/agent.controller.js";

export const agentRouter = Router();

agentRouter.get("/get", isLoggedIn, tenantResolver, getAllowedRoles, getAgents);
agentRouter.get("/get/:agentId", isLoggedIn, tenantResolver, getAgentById);
