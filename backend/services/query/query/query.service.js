// Imports removed for DI
import {
  addQueryValidate,
  editQueryValidate,
} from "../../../validators/query.validate.js";
import { getAssignments } from "../../../utils/utils.js";
import {
  updateSalesTargetOnConfirmed,
  updateSalesTargetOnQueryAdded,
} from "../../salesTarget.service.js";
import { addClientValidator } from "../../../validators/client.validate.js";
import { addAgentValidator } from "../../../validators/agent.validate.js";
import { addCorporateValidator } from "../../../validators/corporate.validate.js";


const validateBranch = async (branchId, Branch) => {
  if (!branchId) throw new Error("Branch is required!");
  const branch = await Branch.findById(branchId);
  if (!branch) throw new Error("Branch does not exist!");
  return branch;
};

const getAssignmentUsers = async (branchId, Role, User, AssignmentCounter) => {
  const rolesInBranch = await Role.find({ branch: branchId, status: "active" });
  return await getAssignments(rolesInBranch, branchId, { User, AssignmentCounter });
};

const createClientEntity = async (
  type,
  data,
  user,
  branch,
  models,
  leadSourceId = null
) => {
  const { Client, Agent, Corporate } = models;
  const commonFields = { user, branch, leadSource: leadSourceId };

  switch (type) {
    case "client":
      const clientRes = addClientValidator.safeParse(data);
      if (!clientRes.success)
        throw zodError("Client validation failed!", clientRes.error);
      const client = await Client.create({
        ...clientRes.data,
        ...commonFields,
      });
      return { entity: client, model: "Client" };

    case "agent":
      const agentRes = addAgentValidator.safeParse(data);
      if (!agentRes.success)
        throw zodError("Agent validation failed!", agentRes.error);
      const agent = await Agent.create({ ...agentRes.data, ...commonFields });
      return { entity: agent, model: "Agent" };

    case "corporate":
      const corpRes = addCorporateValidator.safeParse(data);
      if (!corpRes.success)
        throw zodError("Corporate validation failed!", corpRes.error);
      const corporate = await Corporate.create({
        ...corpRes.data,
        ...commonFields,
      });
      return { entity: corporate, model: "Corporate" };

    default:
      throw new Error("Invalid query type!");
  }
};

export const createQueryService = async ({ body, user, branchId }, models) => {
  const { Query, Branch, Role, SalesTarget, User, AssignmentCounter } = models;
  const { type } = body;
  if (!type) throw new Error("Query type is required!");

  const branch = await validateBranch(branchId, Branch);

  const queryResult = addQueryValidate.safeParse(body);
  if (!queryResult.success)
    throw zodError("Query validation failed!", queryResult.error);

  const assignments = await getAssignmentUsers(branchId, Role, User, AssignmentCounter);
  if (queryResult.data.priority === "hot") {
    queryResult.data.status = "hot_lead";
  }

  const query = await Query.create({
    ...queryResult.data,
    user,
    branch: branchId,
    assignTo: assignments,
  });

  const assignUsers = query.assignTo || [];
  const allUserIds = Array.from(new Set([...assignUsers, query.user]));
  updateSalesTargetOnQueryAdded(allUserIds, SalesTarget);

  const countQueriesInBranch = await Query.countDocuments({ branch: branchId });
  await Query.findByIdAndUpdate(
    query._id,
    { $set: { count: countQueriesInBranch } },
    { new: true }
  );

  const { entity, model } = await createClientEntity(
    type,
    body,
    user,
    branchId,
    models
  );

  query.client = entity._id;
  query.clientModel = model;
  await query.save();

  return { query, clientEntity: entity, branch };
};

export const insertSingleQueryFromExcelService = async (
  queryData,
  user,
  branchId,
  models
) => {
  const { Query, Branch, Role, LeadSource, SalesTarget, User, AssignmentCounter } = models;
  const { type, leadSource } = queryData;

  if (!leadSource) throw new Error("leadSource is required!");
  const leadSrc = await LeadSource.findOne({
    name: { $regex: new RegExp(`^${leadSource}$`, "i") },
  });
  if (!leadSrc) throw new Error("Lead source not found!");

  await validateBranch(branchId, Branch);

  const queryResult = addQueryValidate.safeParse(queryData);
  if (!queryResult.success) throw new Error("Query validation failed!");

  const assignments = await getAssignmentUsers(branchId, Role, User, AssignmentCounter);

  const query = await Query.create({
    ...queryResult.data,
    user,
    branch: branchId,
    leadSource: leadSrc._id,
    assignTo: assignments,
  });

  const assignUsers = query.assignTo || [];
  const allUserIds = Array.from(new Set([...assignUsers, query.user]));
  updateSalesTargetOnQueryAdded(allUserIds, SalesTarget);

  const { entity, model } = await createClientEntity(
    type,
    queryData,
    user,
    branchId,
    models,
    leadSrc._id
  );

  query.client = entity._id;
  query.clientModel = model;
  await query.save();

  return { query, clientEntity: entity };
};

export const updateQueryService = async (queryId, data, models) => {
  const { Query, Client, Agent, Corporate } = models;
  if (!queryId) throw new Error("Query id is required!");

  const queryResult = editQueryValidate.safeParse(data);
  if (!queryResult.success)
    throw zodError("Query validation failed!", queryResult.error);

  const query = await Query.findByIdAndUpdate(
    queryId,
    { ...queryResult.data },
    { runValidators: true, new: true }
  );

  if (!query) throw new Error("Query updation failed!");

  const clientModels = { client: Client, agent: Agent, corporate: Corporate };
  const Model = clientModels[query.type];

  if (Model) {
    const clientEntity = await Model.findByIdAndUpdate(
      query.client,
      { ...queryResult.data },
      { runValidators: true, new: true }
    );
    return { query, clientEntity };
  }

  return { query, clientEntity: null };
};

export const recomputeQueryStatusOnPayments = async (query, SalesTarget) => {
  let totalPaidAmount = 0;
  query.billings.forEach(({ status, amount }) => {
    if (status === "paid") {
      totalPaidAmount += Number(amount || 0);
    }
  });

  const proposalFound = query.proposals.find(({ confirmed }) => confirmed);
  if (
    proposalFound &&
    totalPaidAmount >= proposalFound.itinerary.priceDetails.finalPrice
  ) {
    query.status = "confirmed";
    const assignUsers = query.assignTo || [];
    const allUserIds = Array.from(new Set([...assignUsers, query.user]));
    await updateSalesTargetOnConfirmed(allUserIds, query, SalesTarget);
  }
};
