import asynHandler from "express-async-handler";
// import { Branch } from "../../models/Branch/branch.js";
// import { Role } from "../../models/Role/role.js";
import { branchSchema } from "../../models/Branch/branch.js";
import { roleSchema } from "../../models/Role/role.js";
import { generateTree } from "../../utils/generateTree.js";

export const getTree = asynHandler(async (req, res) => {
  const Branch = await req.getTenantModel("Branch", branchSchema);
  const Role = await req.getTenantModel("Role", roleSchema);

  const branches = await Branch.find();
  const roles = await Role.find();
  const treeData = generateTree(branches, roles, req.userAuth);
  res.json({ success: true, message: "Tree fetched successfully !", treeData });
});
