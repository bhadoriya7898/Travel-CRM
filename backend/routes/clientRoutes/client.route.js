import express from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import {
  createClient,
  editClient,
  getClientById,
  getClients,
} from "../../controllers/clientController/client.controller.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";

export const clientRouter = express.Router();

//! Create Client(private)
clientRouter.post("/create", isLoggedIn, createClient);

//! Get Client(private)
clientRouter.get("/get", isLoggedIn, getAllowedRoles, getClients);

clientRouter.get("/get/:clientId", isLoggedIn, getClientById);

//! Edit Client(private)
clientRouter.put("/update/:clientId", isLoggedIn, editClient);
