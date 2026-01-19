import { Router } from "express";
import { getNotesReport } from "../../controllers/reportsController/notes.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";

export const notesRouter = Router();

notesRouter.get("/get", isLoggedIn, getNotesReport);
