import { Router } from "express";
import { uploadExcel } from "../../config/excelFileHandler.js";
import { upload } from "../../config/multer.js";

import {
  addNotes,
  addQueriesByExcel,
  addQuery,
  addQueryByThirdParty,
  deleteQuery,
  editQuery,
  generateToken,
  getAllQueries,
  getQueriesByBranch,
  getQueryById,
  getUsersToAssignQuery,
  sendMailToClient,
  updateAssignees,
  updateQueryStatus,
} from "../../controllers/queryControllers/query.controller.js";
import { isLoggedIn } from "../../middlewares/isLoggedIn.js";
import { tenantResolver } from "../../middlewares/tenantResolver.js";
import { verifyThirdParty } from "../../middlewares/verifyThirdParty.js";
import { twilioWebhook } from "../../webhooks/twilio.webhook.js";
import { checkUserType } from "../../middlewares/checkUserType.js";
import { getAllowedRoles } from "../../middlewares/dataAccessRoles.js";

export const queryRouter = Router();

//! Get All Queries (private):
queryRouter.get("/get", isLoggedIn, tenantResolver, getAllowedRoles, getAllQueries);

//! GET QUERIES BY BRANCH :
queryRouter.get("/get/branch/:branchId", isLoggedIn, tenantResolver, getQueriesByBranch);

//! Get Query By ID (private):
queryRouter.get("/get/:queryId", isLoggedIn, tenantResolver, getQueryById);

//! Add Query (private) :
queryRouter.post("/create", isLoggedIn, tenantResolver, addQuery);

//! Edit Query (private) :
queryRouter.put("/update/:queryId", isLoggedIn, tenantResolver, editQuery);

//! Delete Query (private) :
queryRouter.delete("/delete/:queryId", isLoggedIn, tenantResolver, checkUserType, deleteQuery);

//! Add Queries By Excel (private) :
queryRouter.post(
  "/create/excel",
  isLoggedIn,
  tenantResolver,
  uploadExcel.single("excel"),
  addQueriesByExcel
);

//! Update Query Status (private) :
queryRouter.post("/update/status", isLoggedIn, tenantResolver, updateQueryStatus);

//! Send Mail To Client (private) :
queryRouter.post(
  "/send/mail/client",
  isLoggedIn,
  tenantResolver,
  upload.array("attachments"),
  sendMailToClient
);

//! Add note (private) :
queryRouter.post("/create/note", isLoggedIn, tenantResolver, addNotes);

//! WEBHOOOK (WHATSAPP) :
queryRouter.post("/webhook/whatsapp", twilioWebhook);

//! Generate API TOKEN : (private)
queryRouter.post("/api-token", isLoggedIn, tenantResolver, generateToken);

//! Add QUERY By ThirdParty Websites : (private)
queryRouter.post("/create/third-party", verifyThirdParty, tenantResolver, addQueryByThirdParty);

queryRouter.get("/assignees/get", isLoggedIn, tenantResolver, getUsersToAssignQuery);
queryRouter.post("/assignees/update", isLoggedIn, tenantResolver, updateAssignees);
