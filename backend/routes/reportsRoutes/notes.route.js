import { Router } from "express";
import { getNotesReport } from "../../controllers/reportsController/notes.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";

export const notesRouter = Router();

notesRouter.get("/get", isLoggedIn, tenantResolver, getNotesReport);
