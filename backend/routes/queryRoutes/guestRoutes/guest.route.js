import { Router } from "express";
import { isLoggedIn } from "../../../middlewares/isLoggedIn.js";
import {
  addGuestDetails,
  editGuestDetails,
  updateGuestDocuments,
} from "../../../controllers/queryControllers/guestControllers/guest.controller.js";
import { upload } from "../../../config/multer.js";

export const guestRouter = Router();

//! Add guest (private) :
guestRouter.post("/create/guest", isLoggedIn, addGuestDetails);

//! Edit guest (private) :
guestRouter.post("/update/guest", isLoggedIn, editGuestDetails);

//! Add guest documents (private) :
guestRouter.post(
  "/create/guest/documents",
  isLoggedIn,
  upload.fields([
    { name: "govId", maxCount: 1 },
    { name: "passportFront", maxCount: 1 },
    { name: "passportBack", maxCount: 1 },
    { name: "visa", maxCount: 1 },
  ]),
  updateGuestDocuments
);
