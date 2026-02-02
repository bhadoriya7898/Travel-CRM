import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import {
  createClient,
  editClient,
  getClientById,
  getClients,
} from "../../controllers/clientController/client.controller.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";

export const clientRouter = express.Router();

//! Create Client(private)
clientRouter.post("/create", isLoggedIn, tenantResolver, createClient);

//! Get Client(private)
clientRouter.get("/get", isLoggedIn, tenantResolver, getAllowedRoles, getClients);

clientRouter.get("/get/:clientId", isLoggedIn, tenantResolver, getClientById);

//! Edit Client(private)
clientRouter.put("/update/:clientId", isLoggedIn, tenantResolver, editClient);
