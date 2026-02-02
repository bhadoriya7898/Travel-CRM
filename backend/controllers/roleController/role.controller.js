import asyncHandler from "express-async-handler";
// import { Role } from "../../models/Role/role.js";
// import { Branch } from "../../models/Branch/branch.js";
import { roleSchema } from "../../models/Role/role.js";
import { branchSchema } from "../../models/Branch/branch.js";

export const createRole = asyncHandler(async (req, res) => {
  const { name, branch: branchId, parent: parentId, status } = req.body;
  
  const Role = await req.getTenantModel("Role", roleSchema);
  const Branch = await req.getTenantModel("Branch", branchSchema);

  if (!name || !branchId || !parentId) {
    throw new Error("Name & Branch & Parent is required !");
  }

  if (
    req.userAuth?.userType === "manager" &&
    name.trim().toLowerCase() === "manager"
  ) {
    throw new Error("Manager cannot create another manager !");
  }

  if (
    req.userAuth?.userType === "manager" &&
    req.userAuth?.branch.toString() !== branchId
  ) {
    throw new Error("Manager cannot create role in a different branch !");
  }

  const branchFound = await Branch.findById(branchId);

  if (!branchFound) {
    throw new Error("Branch not found to add role. Create branch first !");
  }

  const parentFound = await Role.findById(parentId);
  if (!parentFound) {
    throw new Error("Parent not found to add role.");
  }

  if (name.trim().toLowerCase() === "manager") {
    const managerExist = await Role.findOne({ branch: branchId, name });
    if (managerExist) {
      throw new Error("Manager already exist in this branch !");
    }
  }

  const role = await Role.create({
    name,
    branch: branchId,
    parent: parentId,
    status,
  });

  if (!role) {
    throw new Error("Failed to create role !");
  }

  //! Push new role into branch roles array :
  branchFound.roles.push(role._id);
  await branchFound.save();

  res
    .status(201)
    .json({ success: true, message: "Role created successfully", role });
});

export const getRoles = asyncHandler(async (req, res) => {
  const Role = await req.getTenantModel("Role", roleSchema);
  if (req?.userAuth?.userType === "admin") {
    const allRoles = await Role.find();
    res
      .status(200)
      .json({ success: true, message: "All roles", roles: allRoles });
  } else {
    const branchId = req?.userAuth?.branch;
    if (!branchId) {
      throw new Error("Manager's branch not found !");
    }
    const rolesInBranch = await Role.find({ branch: branchId });
    res.json({
      success: true,
      message: "Roles in a single branch",
      roles: rolesInBranch,
    });
  }
});

// export const updateRole = asyncHandler(async (req, res) => {
//   const { name, parent: parentId, status, _id } = req.body;
//   if (!parentId || !_id) {
//     throw new Error("Parent & _id is required !");
//   }

//   const newParent = await Role.findById(parentId);
//   if (!newParent) {
//     throw new Error("Parent not found !");
//   }

//   if (
//     req?.userAuth?.userType === "manager" &&
//     newParent.name.toLowerCase() === "admin"
//   ) {
//     throw new Error("Manager cannot update its own role !");
//   }

//   const originalRole = await Role.findById(_id);
//   if (!originalRole) {
//     throw new Error("original role not found !");
//   }

//   originalRole.parent = parentId;

//   originalRole.name = name ? name : originalRole.name;
//   originalRole.status = status ? status : originalRole.status;

//   await originalRole.save();

//   res.status(201).json({
//     success: true,
//     message: "Role updated successfully !",
//     updatedRole: originalRole,
//   });
// });

export const updateRole = asyncHandler(async (req, res) => {
  const { name, parent: parentId, status, _id } = req.body;
  
  const Role = await req.getTenantModel("Role", roleSchema);
  
  if (!parentId || !_id) {
    throw new Error("Parent & _id are required!");
  }

  const newParent = await Role.findById(parentId);
  if (!newParent) {
    throw new Error("Parent role not found!");
  }

  const originalRole = await Role.findById(_id);
  if (!originalRole) {
    throw new Error("Original role not found!");
  }

  if (originalRole._id.equals(newParent._id)) {
    throw new Error("A role cannot be its own parent!");
  }

  if (
    req?.userAuth?.userType === "manager" &&
    newParent.name.toLowerCase() === "admin"
  ) {
    throw new Error("Manager cannot set Admin as parent role!");
  }

  async function isDescendant(childId, parentIdToCheck) {
    let current = await Role.findById(childId);
    while (current && current.parent) {
      if (current.parent.equals(parentIdToCheck)) {
        return true;
      }
      current = await Role.findById(current.parent);
    }
    return false;
  }

  const cycleExists = await isDescendant(parentId, originalRole._id);
  if (cycleExists) {
    throw new Error("Cannot set parent role to one of its own descendants!");
  }

  originalRole.parent = parentId;
  originalRole.name = name ? name : originalRole.name;
  originalRole.status = status ? status : originalRole.status;

  await originalRole.save();

  res.status(201).json({
    success: true,
    message: "Role updated successfully!",
    updatedRole: originalRole,
  });
});
