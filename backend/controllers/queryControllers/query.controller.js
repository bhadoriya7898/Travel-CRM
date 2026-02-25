import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
// Method imports
// import { LeadSource } from "../../models/AdminSettings/leadSource.js";
// import { Agent } from "../../models/Agent/agent.js";
// import { ApiToken } from "../../models/ApiToken/apiToken.js";
// import { Branch } from "../../models/Branch/branch.js";
// import { Client } from "../../models/Client/client.js";
// import { Corporate } from "../../models/Corporate/corporate.js";
// import { Email } from "../../models/Email/email.js";
// import { Query } from "../../models/Query/query.js";
// import { Role } from "../../models/Role/role.js";
// import { User } from "../../models/User/user.js";
// import { Followup } from "../../models/Followup/followup.js";
// import { PaymentLink } from "../../models/PaymentLink/paymentLink.js";

import { leadSourceSchema } from "../../models/AdminSettings/leadSource.js";
import { agentSchema } from "../../models/Agent/agent.js";
import { apiTokenSchema } from "../../models/ApiToken/apiToken.js";
import { branchSchema } from "../../models/Branch/branch.js";
import { clientSchema } from "../../models/Client/client.js";
import { corporateSchema } from "../../models/Corporate/corporate.js";
import { emailSchema } from "../../models/Email/email.js";
import { querySchema } from "../../models/Query/query.js";
import { roleSchema } from "../../models/Role/role.js";
import { userSchema } from "../../models/User/user.js";
import { Company } from "../../models/Company/company.js";
import { User } from "../../models/User/user.js";
import { getTenantModel } from "../../utils/connectionManager.js";
import { followupSchema } from "../../models/Followup/followup.js";
import { paymentLinkSchema } from "../../models/PaymentLink/paymentLink.js";
import { salesTargetSchema } from "../../models/SalesTarget/salesTarget.js";
import { assignmentCounterSchema } from "../../models/AssignmentCounter/assignmentCounter.js";
import { updateSalesTargetOnQueryAdded } from "../../services/salesTarget.service.js";
import { getImagePath } from "../../utils/getImagePath.js";
import {
  excelDateToJSDate,
  parseExcelToJson,
} from "../../utils/parseExcelToJson.js";
import { emailHtml, sendEmail } from "../../utils/sendEmail.js";
import { sendWhatsappMessage } from "../../utils/sendWhatsapp.js";
import { getAssignments, getDescendantRoleIds } from "../../utils/utils.js";
import { zodError } from "../../utils/zodError.js";
import { addAgentValidator } from "../../validators/agent.validate.js";
import { addClientValidator } from "../../validators/client.validate.js";
import { addCorporateValidator } from "../../validators/corporate.validate.js";
import { emailValidator } from "../../validators/email.validate.js";
import { addQueryValidate } from "../../validators/query.validate.js";
import { findItinerariesByDestination } from "../../webhooks/twilio.webhook.js";
import {
  createQueryService,
  insertSingleQueryFromExcelService,
  updateQueryService,
} from "../../services/query/query/query.service.js";
// import { Followup } from "../../models/Followup/followup.js";
// import { PaymentLink } from "../../models/PaymentLink/paymentLink.js";

export const addQuery = asyncHandler(async (req, res) => {
  const { branch } = req.body;
  const user = req?.userAuth._id;
  if (!user) throw new Error("User not found!");

  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const Client = await req.getTenantModel("Client", clientSchema);
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Corporate = await req.getTenantModel("Corporate", corporateSchema);
  const SalesTarget = await req.getTenantModel("SalesTarget", salesTargetSchema);
  const User = await req.getTenantModel("User", userSchema);
  const AssignmentCounter = await req.getTenantModel("AssignmentCounter", assignmentCounterSchema);

  const models = { Query, Branch, Role, Client, Agent, Corporate, SalesTarget, User, AssignmentCounter };

  const {
    query,
    clientEntity,
    branch: branchData,
  } = await createQueryService(
    {
      body: req.body,
      user,
      branchId: branch,
    },
    models
  );

  try {
    const itinerariesFound = await findItinerariesByDestination(
      query.destination
    );
    const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);
    await sendWhatsappMessage(
      branchData._id,
      itinerariesFound,
      `whatsapp:${query.mobile}`,
      query.destination,
      ApiToken
    );
  } catch (error) {
    console.log("Error in sending whatsapp message:", error);
  }

  res.status(201).json({
    success: true,
    message: `Query and ${query.clientModel} added successfully!`,
    query,
    [query.clientModel.toLowerCase()]: clientEntity,
  });
});

export const addQueriesByExcel = asyncHandler(async (req, res) => {
  if (!req.file || !req.file.buffer)
    throw new Error("File not found. Please reupload!");
  const { branch } = req.body;
  if (!branch) throw new Error("Branch id not found!");

  const jsonData = parseExcelToJson(req.file.buffer);

  jsonData.forEach((row) => {
    if (typeof row.fromDate === "number" || !isNaN(row.fromDate))
      row.fromDate = excelDateToJSDate(row.fromDate);
    if (typeof row.toDate === "number" || !isNaN(row.toDate))
      row.toDate = excelDateToJSDate(row.toDate);
    row.email = row.email
      ?.toString()
      .replace(/^mailto:/i, "")
      .trim();
    row.mobile = row.mobile?.toString().trim();
    row.firstName = row.firstName?.toString().trim();
    row.city = row.city?.toString().trim();
    row.branch = branch;
    row.adult = Number(row.adult);
    row.child = Number(row.child);
    row.infant = Number(row.infant);
  });

  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const Client = await req.getTenantModel("Client", clientSchema);
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Corporate = await req.getTenantModel("Corporate", corporateSchema);
  const SalesTarget = await req.getTenantModel("SalesTarget", salesTargetSchema);
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const User = await req.getTenantModel("User", userSchema);
  const AssignmentCounter = await req.getTenantModel("AssignmentCounter", assignmentCounterSchema);

  const models = { Query, Branch, Role, Client, Agent, Corporate, SalesTarget, LeadSource, User, AssignmentCounter };

  const queries = jsonData.map((row) =>
    insertSingleQueryFromExcelService(row, req.userAuth?._id, branch, models)
  );

  const result = await Promise.all(queries);

  res.json({
    success: true,
    message: "Queries added successfully!",
    queries: result,
  });
});

export const editQuery = asyncHandler(async (req, res) => {
  const { queryId } = req.params;

  const Query = await req.getTenantModel("Query", querySchema);
  const Client = await req.getTenantModel("Client", clientSchema);
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Corporate = await req.getTenantModel("Corporate", corporateSchema);

  const models = { Query, Client, Agent, Corporate };

  const { query, clientEntity } = await updateQueryService(queryId, req.body, models);

  res.status(201).json({
    success: true,
    message: "Query updated successfully!",
    query,
    client: clientEntity,
  });
});

export const deleteQuery = asyncHandler(async (req, res) => {
  const { queryId } = req.params;
  if (!queryId) throw new Error("Query id is required!");

  const Query = await req.getTenantModel("Query", querySchema);
  const Email = await req.getTenantModel("Email", emailSchema);
  const Followup = await req.getTenantModel("Followup", followupSchema);
  const PaymentLink = await req.getTenantModel("PaymentLink", paymentLinkSchema);

  const query = await Query.findById(queryId).lean();
  if (!query) {
    throw new Error("Query not found to delete.");
  }
  const mails = query.mails;
  for (let i = 0; i < mails.length; i++) {
    const mailId = mails[i];
    await Email.findByIdAndDelete(mailId);
  }
  const followups = query.followups;
  for (let i = 0; i < followups.length; i++) {
    const followupId = followups[i];
    await Followup.findByIdAndDelete(followupId);
  }
  const billings = query.billings;
  for (let i = 0; i < billings.length; i++) {
    const paymentLinkId = billings[i].paymentLink;
    await PaymentLink.findByIdAndDelete(paymentLinkId);
  }

  await Query.findByIdAndDelete(queryId);

  res.status(201).json({
    success: true,
    message: "Query deleted successfully!",
  });
});

export const insertQueryIntoDB = async (queryData, user, branch) => {
  return new Promise(async (res, rej) => {
    const { type, leadSource } = queryData;

    if (!leadSource) {
      const err = new Error("leadSource  is required !");
      rej(err);
    }

    const leadSrc = await LeadSource.findOne({
      name: { $regex: new RegExp(`^${leadSource}$`, "i") },
    });

    if (leadSrc) {
      const err = new Error("Lead source not found !");
      rej(err);
    }

    //! Check type :
    if (!type) {
      const err = new Error("Query type is required !");
      rej(err);
    }
    //! Check branch :
    if (!branch) {
      const err = new Error("Branch is required !");
      rej(err);
    }
    const branchExist = await Branch.findById(branch);
    if (!branchExist) {
      const err = new Error("Branch does not exist !");
      rej(err);
    }
    const queryResult = addQueryValidate.safeParse(queryData);
    if (!queryResult.success) {
      // next(zodError("Query validation failed !", queryResult.error));

      rej(new Error("Query validation failed !"));
    }

    if (!user) {
      const err = new Error("User not found !");
      rej(err);
    }
    const rolesInBranch = await Role.find({ branch, status: "active" });
    const assignments = await getAssignments(rolesInBranch);
    const assignUsers = query.assignTo || [];
    const allUserIds = Array.from(new Set([...assignUsers, query.user]));
    updateSalesTargetOnQueryAdded(allUserIds);
    const query = await Query.create({
      ...queryResult.data,
      user,
      branch,
      leadSource: leadSrc._id,
      assignTo: assignments,
    });
    if (type === "client") {
      //! Add Client to db :
      const clientResult = addClientValidator.safeParse(queryData);
      if (!clientResult.success) {
        // next(zodError("Client validation failed !", queryResult.error));
        rej(new Error("Client validation failed !"));
      }
      const client = await Client.create({
        ...clientResult.data,
        user,
        branch,
        leadSource: leadSrc._id,
      });
      query.client = client._id;
      query.clientModel = "Client";
      await query.save();
      res({
        success: true,
        client,
        query,
      });
    } else if (type === "agent") {
      //! Add Agent to db :
      const agentResult = addAgentValidator.safeParse(queryData);
      if (!agentResult.success) {
        // next(zodError("Agent validation failed !", agentResult.error));
        rej(new Error("Agent validation failed !"));
      }
      const agent = await Agent.create({
        ...agentResult.data,
        user,
        branch,
        leadSource: leadSrc._id,
      });
      query.client = agent._id;
      query.clientModel = "Agent";
      await query.save();
      res({
        success: true,
        agent,
        query,
      });
    } else if (type === "corporate") {
      //! Add Corporate to db :
      const corporateResult = addCorporateValidator.safeParse(queryData);
      if (!corporateResult.success) {
        // next(zodError("Corporate validation failed !", corporateResult.error));
        rej(new Error("Corporate validation failed !"));
      }
      const corporate = await Corporate.create({
        ...corporateResult.data,
        user,
        branch,
        leadSource: leadSrc._id,
      });
      query.client = corporate._id;
      query.clientModel = "Corporate";
      await query.save();
      res({
        success: true,
        corporate,
        query,
      });
    } else {
      const err = new Error("Invalid query type !");
      rej(err);
    }
  });
};

export const updateQueryStatus = asyncHandler(async (req, res) => {
  const { _id, status } = req.body;
  if (!_id || !status) {
    throw new Error("Id & status is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const queryDoc = await Query.findById(_id);
  if (!queryDoc) {
    throw new Error("Query not found !");
  }

  const oldStatus = queryDoc.status;
  if (oldStatus === "cancelled" && status === "confirmed") {
    throw new Error("You cannot mannually change status to confirmed !");
  }

  if (status === "cancelled" && queryDoc.proposals && queryDoc.proposals.length > 0) {
    queryDoc.proposals.forEach((prop) => {
      if (prop.confirmed) {
        prop.confirmed = false;
      }
    });
  }

  queryDoc.status = status;
  const query = await queryDoc.save();
  if (!query) {
    throw new Error("Query updation failed !");
  }
  res.status(201).json({
    success: true,
    message: "Query status updated successfully !",
    query,
  });
});

export const sendMailToClient = asyncHandler(async (req, res, next) => {
  const { _id } = req.body;
  if (!_id) {
    throw new Error("Query id is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);
  const Email = await req.getTenantModel("Email", emailSchema);

  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }

  const attachments = [];
  if (req.files && req.files.length > 0) {
    req.files.forEach((file) => {
      attachments.push({
        filename: file.filename,
        path: getImagePath(file.filename),
      });
    });
  }
  const cc = req.body?.cc?.split(",") || [];
  const emailResult = emailValidator.safeParse({ ...req.body, cc });
  if (!emailResult.success) {
    next(zodError("Mail validation failed !", emailResult.error));
    return;
  }

  const mail = await Email.create({
    ...emailResult.data,
    attachments,
  });
  if (!mail) {
    throw new Error("Failed to create mail !");
  }
  const html = await emailHtml({
    body: emailResult.data.body,
    type: "client_query_email",
    branch: query.branch,
  });
  const message = {
    to: emailResult.data.to,
    cc: emailResult.data.cc,
    subject: emailResult.data.subject,
    html,
    attachments: attachments,
  };
  //! Send Email :
  await sendEmail(message, req.userAuth._id, req);
  //! Add mail id to query mails array :
  query.mails.push(mail._id);
  //! Save query :
  await query.save();

  res.json({ success: true, message: "Mail sent successfully !" });
});

export const getAllQueries = asyncHandler(async (req, res) => {
  console.log("getAllQueries hit. User:", req.userAuth?.email, "Type:", req.userAuth?.userType, "Role:", req.userAuth?.role);
  
  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const Followup = await req.getTenantModel("Followup", followupSchema);
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const User = await req.getTenantModel("User", userSchema);
  const Client = await req.getTenantModel("Client", clientSchema);
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Corporate = await req.getTenantModel("Corporate", corporateSchema);

  if (req.userAuth?.userType === "admin" || req.userAuth?.userType === "superAdmin") {
    console.log("Fetching all queries for admin/superAdmin");
    const queries = await Query.find()
      .populate({
        path: "branch",
        model: Branch,
        populate: {
          path: "roles",
          model: Role,
        },
      })
      .populate({
        path: "followups",
        model: Followup,
        populate: {
          path: "user",
          model: User,
        },
      })
      .populate({
        path: "leadSource",
        model: LeadSource,
      })
      .populate({
        path: "assignTo",
        model: User,
        select: "_id firstName lastName role",
        populate: {
          path: "role",
          model: Role,
        },
      })
      .populate({
        path: "notes",
        populate: {
          path: "user",
          model: User,
          select: "-password",
        },
      });
    console.log(`Found ${queries.length} queries`);
    res.json({
      success: true,
      message: "Queries fetched successfully !",
      queries,
    });
  } else {
    console.log("Fetching queries for non-admin");
    const branch = req?.userAuth.branch;
    if (!branch) {
      throw new Error("Branch is required !");
    }
    const currentUserId = req.userAuth._id;
    const queries = await Query.find({
      branch,
      $or: [{ user: currentUserId }, { assignTo: currentUserId }],
    })
      .populate({
        path: "leadSource",
        model: LeadSource,
      })
      .populate({
        path: "branch",
        model: Branch,
      })
      .populate({
        path: "assignTo",
        model: Role,
      })
      .populate({
        path: "followups",
        model: Followup,
        populate: {
          path: "user",
          model: User,
        },
      })
      .populate({
        path: "notes",
        populate: {
          path: "user",
          model: User,
          select: "-password",
        },
      });
    console.log(`Found ${queries.length} queries for branch/user`);
    res.json({
      success: true,
      message: "Queries fetched successfully !",
      queries,
    });
  }
});

export const getQueriesByBranch = asyncHandler(async (req, res) => {
  const { branchId } = req.params;
  if (!branchId) {
    throw new Error("Branch id is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const queries = await Query.find({ branch: branchId });
  res.status(200).json({
    success: true,
    message: "Queries fetched successfully !",
    queries,
  });
});

export const getQueryById = asyncHandler(async (req, res) => {
  const { queryId } = req.params;

  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const Followup = await req.getTenantModel("Followup", followupSchema);
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const User = await req.getTenantModel("User", userSchema);
  const Email = await req.getTenantModel("Email", emailSchema);
  const PaymentLink = await req.getTenantModel("PaymentLink", paymentLinkSchema);
  // Ensure potential dynamic ref models are registered on the connection
  await req.getTenantModel("Client", clientSchema);
  await req.getTenantModel("Agent", agentSchema);
  await req.getTenantModel("Corporate", corporateSchema);

  const query = await Query.findById(queryId)
    .populate({
      path: "branch",
      model: Branch,
      populate: {
        path: "roles",
        model: Role,
      },
    })
    .populate({
      path: "leadSource",
      model: LeadSource,
    })
    .populate({
      path: "assignTo",
      model: Role,
    })
    .populate({
      path: "mails",
      model: Email,
    })
    .populate({
      path: "followups",
      model: Followup,
    })
    .populate({
      path: "client",
      // model is dynamic based on refPath 'clientModel'
    })
    .populate({
      path: "assignTo",
      model: User,
      select: "_id firstName lastName role",
      populate: {
        path: "role",
        model: Role,
      },
    })
    .populate({
      path: "notes",
      populate: {
        path: "user",
        model: User,
        select: "-password",
      },
    })
    .populate({
      path: "billings",
      populate: {
        path: "paymentLink",
        model: PaymentLink,
      },
    });
  if (!query) {
    throw new Error("Query not found !");
  }
  res.json({ success: true, message: "Query fetched successfully !", query });
});

export const addNotes = asyncHandler(async (req, res) => {
  const { _id, note } = req.body;
  if (!_id || !note) {
    throw new Error("query id & notes are required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);

  const query = await Query.findByIdAndUpdate(
    _id,
    {
      $push: {
        notes: {
          text: note,
          date: new Date().toISOString(),
          user: req.userAuth._id,
        },
      },
    },
    { runValidators: true, new: true }
  );
  // query.notes.push({ text: note, date: new Date().toLocaleDateString() });
  // await query.save();

  res.status(201).json({
    success: true,
    message: "Notes add successfully !",
    notes: query.notes,
  });
});

export const generateToken = asyncHandler(async (req, res) => {
  const { branch } = req.body;
  if (!branch) {
    throw new Error("Branch is required !");
  }
  const payload = {
    userId: req.userAuth._id,
    company: req.userAuth.company?._id || req.userAuth.company,
    branch,
    permissions: ["add_query"],
    issuer: "travelcrm",
  };
  const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
    expiresIn: "30d",
  });

  const data = {
    name: "add_query",
    tokens: { authToken: token },
    user: req.userAuth._id,
    branch,
  };

  const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);

  let updatedToken = null;

  updatedToken = await ApiToken.findOneAndUpdate(
    {
      name: "add_query",
      branch,
    },
    data,
    {
      runValidators: true,
      new: true,
    }
  );
  if (!updatedToken) {
    updatedToken = await ApiToken.create({
      ...data,
    });
  }
  res.status(201).json({
    success: true,
    message: "Token generated successfully !",
    tokens: updatedToken.tokens,
  });
});

export const addQueryByThirdParty = asyncHandler(async (req, res, next) => {
  //! Add query to db :
  const { type } = req.body;
  //! Check type :
  if (!type) {
    throw new Error("Query type is required !");
  }
  
  const userId = req.userAuth.userId;
  const branchId = req.userAuth.branch;
  if (!userId || !branchId) {
    throw new Error("Branch and user is required !");
  }

  const Query = await req.getTenantModel("Query", querySchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Client = await req.getTenantModel("Client", clientSchema);
  const Agent = await req.getTenantModel("Agent", agentSchema);
  const Corporate = await req.getTenantModel("Corporate", corporateSchema);
  const LeadSource = await req.getTenantModel("LeadSource", leadSourceSchema);
  const Role = await req.getTenantModel("Role", roleSchema);
  const AssignmentCounter = await req.getTenantModel("AssignmentCounter", assignmentCounterSchema);
  const User = await req.getTenantModel("User", userSchema);

  const countQueriesInBranch = await Query.countDocuments({ branch: branchId });
  const branchExist = await Branch.findById(branchId);
  if (!branchExist) {
    throw new Error("Branch does not exist !");
  }

  let resolvedLeadSourceId;
  if (req.body.leadSource) {    
    const leadSrc = await LeadSource.findOne({
      name: { $regex: new RegExp(`^${req.body.leadSource}$`, "i") },
    });
    if (leadSrc) {
      resolvedLeadSourceId = leadSrc._id;
    } else {
      return next(new Error(`Lead source '${req.body.leadSource}' not found !`));
    }
  } else {
     return next(new Error("Lead source is required !"));
  }

  const queryResult = addQueryValidate.safeParse({ ...req.body, branch: branchId });
  if (!queryResult.success) {
    return next(zodError("Query validation failed !", queryResult.error));
  }

  const rolesInBranch = await Role.find({ branch: branchId, status: "active" });
  const assignments = await getAssignments(rolesInBranch, branchId, { User, AssignmentCounter });

  const query = await Query.create({
    ...queryResult.data,
    user: userId,
    branch: branchId,
    leadSource: resolvedLeadSourceId,
    assignTo: assignments,
  });

  //! Send Whatsapp Message :
  const itinerariesFound = await findItinerariesByDestination(
    query.destination
  );
  try {
    const ApiToken = await req.getTenantModel("ApiToken", apiTokenSchema);
    await sendWhatsappMessage(
      branchExist._id,
      itinerariesFound,
      `whatsapp:${query.mobile}`,
      query.destination,
      ApiToken
    );
  } catch (error) {
    console.log("Error in sending whatsapp message :", error);
  }

  await Query.findByIdAndUpdate(
    query._id,
    {
      $inc: {
        count: countQueriesInBranch + 1,
      },
    },
    { new: true, runValidators: true }
  );
  if (type === "client") {
    //! Add Client to db :
    const clientResult = addClientValidator.safeParse({ ...req.body, branch: branchId });
    if (!clientResult.success) {
      return next(zodError("Client validation failed !", queryResult.error));
    }
    const client = await Client.create({ ...clientResult.data, user: userId, branch: branchId });
    query.client = client._id;
    query.clientModel = "Client";
    await query.save();
    res.status(201).json({
      success: true,
      message: "Query and Client add successfully !",
      query,
      client,
    });
  } else if (type === "agent") {
    //! Add Agent to db :
    const agentResult = addAgentValidator.safeParse({ ...req.body, branch: branchId });
    if (!agentResult.success) {
      next(zodError("Agent validation failed !", agentResult.error));
    }
    const agent = await Agent.create({ ...agentResult.data, user: userId });
    query.client = agent._id;
    query.clientModel = "Agent";
    await query.save();
    res.status(201).json({
      success: true,
      message: "Query and Agent add successfully !",
      query,
      agent,
    });
  } else if (type === "corporate") {
    //! Add Corporate to db :
    const corporateResult = addCorporateValidator.safeParse({
      ...req.body,
      branch: branchId,
    });
    if (!corporateResult.success) {
      return next(
        zodError("Corporate validation failed !", corporateResult.error)
      );
    }
    const corporate = await Corporate.create({
      ...corporateResult.data,
      user: userId,
      branch: branchId,
    });
    query.client = corporate._id;
    query.clientModel = "Corporate";
    await query.save();
    res.status(201).json({
      success: true,
      message: "Query and Corporate add successfully !",
      query,
      corporate,
    });
  } else {
    throw new Error("Invalid query type !");
  }
});

export const getUsersToAssignQuery = asyncHandler(async (req, res) => {
  const { branchId } = req.query;
  if (!branchId) throw new Error("BranchId is required !");

  const Branch = await req.getTenantModel("Branch", branchSchema);
  const User = await req.getTenantModel("User", userSchema);

  const branch = await Branch.findById(branchId).populate({
    path: "roles",
    model: "Role",
  });
  if (!branch) throw new Error("Branch not found !");
  let salesRole = null;
  let operationsRole = null;
  let accountantRole = null;
  branch.roles.forEach((role) => {
    if (role.name.toLowerCase() === "sales") {
      salesRole = role;
    } else if (role.name.toLowerCase() === "operations") {
      operationsRole = role;
    } else if (role.name.toLowerCase() === "accountant") {
      accountantRole = role;
    }
  });
  if (!salesRole || !operationsRole || !accountantRole)
    throw new Error(
      "Sales, Operations or  Accountant role is not in this branch."
    );
  const userData = {
    sales: [],
    operations: [],
    accountant: [],
  };
  const salesChildrens = await getDescendantRoleIds(
    salesRole._id,
    branch.roles
  );
  const operationsChildrens = await getDescendantRoleIds(
    operationsRole._id,
    branch.roles
  );
  const accountantChildrens = await getDescendantRoleIds(
    accountantRole._id,
    branch.roles
  );
  const branchUsers = await User.find({ branch: branch._id }).populate({
    path: "role",
    model: "Role",
  });
  branchUsers.forEach(({ role, _id, firstName, lastName }) => {
    if (
      salesChildrens.includes(role._id.toString()) ||
      role.name.toLowerCase() === "sales"
    ) {
      userData.sales.push({ _id, firstName, lastName, role });
    } else if (
      operationsChildrens.includes(role._id.toString()) ||
      role.name.toLowerCase() === "operations"
    ) {
      userData.operations.push({ _id, firstName, lastName, role });
    } else if (
      accountantChildrens.includes(role._id.toString()) ||
      role.name.toLowerCase() === "accountant"
    ) {
      userData.accountant.push({ _id, firstName, lastName, role });
    }
  });
  res.status(200).json({ success: true, message: "Assignees data", userData });
});

export const updateAssignees = asyncHandler(async (req, res) => {
  const { _id, department, userId } = req.body;
  const deps = ["sales", "operations", "accountant"];
  if (!_id || !userId || !department || !deps.includes(department)) {
    throw new Error("Missing fields required or wrong department value");
  }
  const pos = deps.findIndex((value) => value === department);
  const query = await Query.findById(_id);
  if (!query) {
    throw new Error("Query not found !");
  }
  const userFound = await User.findById(userId);
  if (!userFound) {
    throw new Error("User not found to assign a query");
  }
  query.assignTo[pos] = userId;
  await query.save();
  res
    .status(201)
    .json({ success: true, message: "Assignee updated successfully !", query });
});
