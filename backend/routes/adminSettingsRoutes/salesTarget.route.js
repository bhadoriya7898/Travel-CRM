import { Router } from "express";
import {
  getTarget,
  setTarget,
} from "../../controllers/salesTargetController/salesTarget.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const salesTargetRouter = Router();

salesTargetRouter.post("/create", isLoggedIn, tenantResolver, setTarget);
salesTargetRouter.get("/get", isLoggedIn, tenantResolver, getTarget);
