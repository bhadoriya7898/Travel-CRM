import { Router } from "express";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { getPixabayImages } from "../../controllers/pixabayController/pixabay.controller.js";

export const pixabayRouter = Router();

pixabayRouter.get("/get", isLoggedIn, getPixabayImages);
