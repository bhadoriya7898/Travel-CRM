import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";
import {
  getAgentById,
  getAgents,
} from "../../controllers/agentController/agent.controller.js";

export const agentRouter = Router();

agentRouter.get("/get", isLoggedIn, getAllowedRoles, getAgents);
agentRouter.get("/get/:agentId", isLoggedIn, getAgentById);
