import { Router } from "express";
import {
  getTarget,
  setTarget,
} from "../../controllers/salesTargetController/salesTarget.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";

export const salesTargetRouter = Router();

salesTargetRouter.post("/create", isLoggedIn, setTarget);
salesTargetRouter.get("/get", isLoggedIn, getTarget);
