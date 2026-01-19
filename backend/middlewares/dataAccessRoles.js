import asyncHandler from "express-async-handler";
import { Branch } from "../models/Branch/branch.js";
import { Role } from "../models/Role/role.js";

export const getAllowedRoles = asyncHandler(async (req, res, next) => {
  if (req?.userAuth.userType === "admin") {
    next();
    return;
  }
  const currentRole = req?.userAuth?.role;
  const currentBranch = req?.userAuth?.branch;
  if (!currentRole || !currentBranch) {
    next(new Error("Unauthorized !"));
  }
  const branch = await Branch.findById({ _id: currentBranch }).populate({
    path: "roles",
    model: "Role",
  });
  const role = await Role.findById(currentRole);
  const childrens = getChildrens(currentRole, branch.roles);
  req.allowedRoles = [role, ...childrens];
  next();
});

export const getChildrens = (parentId, roles, visited = new Set()) => {
  let descendants = [];

  const parentIdStr = parentId.toString();

  if (visited.has(parentIdStr)) {
    return descendants;
  }
  visited.add(parentIdStr);

  const directChildren = roles.filter((role) => {
    if (!role.parent) return false;

    const roleParentId = role.parent.toString();
    return roleParentId === parentIdStr;
  });

  for (const child of directChildren) {
    descendants.push(child);

    const childId = typeof child._id === "object" ? child._id.$oid : child._id;

    const childDescendants = getChildrens(childId, roles, new Set(visited));
    descendants = descendants.concat(childDescendants);
  }

  return descendants;
};
