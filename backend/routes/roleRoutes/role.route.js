import express from "express";
import {
  createRole,
  getRoles,
  updateRole,
} from "../../controllers/roleController/role.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { getTree } from "../../controllers/treeControllers/tree.controller.js";

export const roleRouter = express.Router();

//! Create Role(private)
roleRouter.post("/create", isLoggedIn, checkUserType, createRole);

//! Get Roles(private)
roleRouter.get("/get", isLoggedIn, checkUserType, getRoles);

//! Get Roles Tree(private)
roleRouter.get("/tree", isLoggedIn, checkUserType, getTree);

//! Update Roles(private)
roleRouter.put("/update", isLoggedIn, checkUserType, updateRole);
