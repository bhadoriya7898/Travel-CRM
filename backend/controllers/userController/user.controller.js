import asyncHandler from "express-async-handler";
import mongoose from "mongoose";
// Static models for Master DB (Auth/Login)
import { User as MasterUser } from "../../models/User/user.js"; 
import { Company } from "../../models/Company/company.js"; 
// import { Role } from "../../models/Role/role.js"; // Not needed statically?
// import { Branch } from "../../models/Branch/branch.js"; // Not needed statically?

// Schemas for Tenant DB (Data)
// import { branchSchema } from "../../models/Branch/branch.js"; 
// import { assignmentCounterSchema } from "../../models/AssignmentCounter/assignmentCounter.js";

import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/generateToken.js";

import {
  generatePassword,
  hashPassword,
} from "../../utils/generatePassword.js";
import { emailHtml, sendEmail } from "../../utils/sendEmail.js";
import { userProfileUpdateValidator } from "../../validators/user.validate.js";
import { Attendance } from "../../models/Reports/attendance.js";
import { getChildrens } from "../../middlewares/dataAccessRoles.js";
// import { AssignmentCounter } from "../../models/AssignmentCounter/assignmentCounter.js";
// import { Query } from "../../models/Query/query.js";
import {
  INVITE_TEAM_MEMBER_BODY,
  INVITE_TEAM_MEMBER_RESET_PASSWORD_BODY,
} from "../../constants/emailTemplate.constant.js";

const getRolesUnderCurrentUser = async (user) => {
  const rolesByBranch = {};
  
  // Super Admin doesn't have roles/branches
  if (user.userType === "superAdmin") {
    return rolesByBranch;
  }
  
  if (user.userType === "admin") {
    const branches = await Branch.find({}).populate({
      path: "roles",
      model: "Role",
    });
    branches.forEach((br) => {
      rolesByBranch[br._id] = [...br.roles];
    });
    return rolesByBranch;
  }
  const currentRole = user.role;
  const currentBranch = user.branch;
  if (!currentRole || !currentBranch) {
    throw new Error("Role or Branch not found !");
  }
  const branch = await Branch.findById({ _id: currentBranch._id }).populate({
    path: "roles",
    model: "Role",
  });
  const childrens = getChildrens(currentRole, branch.roles);
  rolesByBranch[branch._id] = [currentRole, ...childrens];
  return rolesByBranch;
};

export const getUsersByQuery = asyncHandler(async (req, res) => {
  try {
    const { queryId } = req.params;
    if (!queryId) throw new Error("Query id is required !");


    if (!req.getTenantModel) {
      throw new Error("req.getTenantModel is not defined");
    }

    // Rely on connectionManager's pre-registration of schemas
    const User = await req.getTenantModel("User");
    const Query = await req.getTenantModel("Query");
    const Role = await req.getTenantModel("Role");


    // Verify userAuth exists (it should via middleware, but safe check)
    if (!req.userAuth || !req.userAuth._id) {
       throw new Error("req.userAuth or _id is missing");
    }

    const currentUser = await User.findById(req.userAuth._id)
      .populate({ path: "role", model: Role })
      .select("_id firstName lastName role branch"); // fetching branch too


    // if (!currentUser) throw new Error("Unauthorized");

    const query = await Query.findById(queryId).populate({
      path: "assignTo",
      model: User,
      select: "_id firstName lastName role",
      populate: {
        path: "role",
        model: Role,
      },
    });

    
    if (!query) throw new Error("Query not found !");

    let users = [];
    if (currentUser) users.push(currentUser);

    if (query.assignTo && Array.isArray(query.assignTo)) {
      users = [...users, ...query.assignTo];
    }
    
    // FETCH ALL USERS IN THE SAME BRANCH
    // The user wants to see all potential assignees, not just current ones.
    const branchId = query.branch; 
    if (branchId) {
        const branchUsers = await User.find({ branch: branchId })
            .populate({ path: "role", model: Role })
            .select("_id firstName lastName role");
        
        users = [...users, ...branchUsers];
    }



    // Filter out nulls and items without _id
    users = users.filter(u => u && u._id);

    // Remove duplicates based on _id
    const uniqueUsers = Array.from(new Map(users.map(u => [u._id.toString(), u])).values());

    // Manager logic (already covered by branchUsers? If Manager is in same branch, yes. If manager is cross-branch admin, maybe not?)
    // Conserve admin-manager logic just in case:
    const userType = req.userAuth.userType;

    if (userType === "admin") {
      const manager = await User.findOne({
        userType: "manager",
        branch: query.branch,
      })
        .populate({ path: "role", model: Role })
        .select("_id firstName lastName role");
      
      if (manager) {
         if (!uniqueUsers.find(u => u._id.toString() === manager._id.toString())) {
           uniqueUsers.push(manager);
         }
      }
    }
    

    res.status(200).json({
      success: true,
      message: "Users related this query fetched",
      users: uniqueUsers,
    });
  } catch (error) {
    console.error("getUsersByQuery Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
      stack: error.stack
    });
  }
});

export const userLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new Error("email & password required !");
  }
  
  // Login checks Master DB for Authentication
  const user = await MasterUser.findOne({ email })
    // We cannot populate Branch/Role from Master if they are in Tenant DB.
    // For now, removing population here. 
    // If the frontend relies on populated data after login, we might need to fetch it from Tenant *after* verifying auth.
    // However, since we don't know the tenant yet, we can't easily fetch it unless we use the user.branch or user.company.
    // Assuming basic auth works with MasterUser.
    .select("+password"); // password not selected by default? or implied. default select in schema?

  // Re-fetch populated if needed? 
  // Actually, let's keep it simple. If we need role/branch names, we might have an issue.
  // But let's proceed with Auth.
  
  // Revert to original populate attempt? 
  // If models are in Tenant, populate will fail (return null).
  // Best to just return the user object.
  // Original code:
  // .populate({ path: "branch", model: "Branch", ... }) 

  if (!user) {
    throw new Error("Invalid Credentials !");
  }
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw new Error("Invalid Credentials !");
  }

  let companyData = null;
  // Subscription check – block login if company subscription has expired
  if (user.userType !== "superAdmin" && user.company) {
    companyData = await Company.findById(user.company).select("subscription status");
    if (!companyData) {
      throw new Error("Company not found. Please contact your administrator.");
    }
    if (companyData.status === "inactive") {
      throw new Error("Your company account has been deactivated. Please contact your administrator.");
    }
    if (companyData.subscription && new Date() > new Date(companyData.subscription.endDate)) {
      throw new Error(
        "Your company's subscription has expired. Please contact your administrator to renew."
      );
    }
  }

  const token = generateToken(user);
  let branches = null;
  // Admin fetching all branches logic? This assumes branches are in Master?
  // If branches are in Tenant, this query `Branch.find()` won't work without tenant context.
  // Admin usually has access to their company's branches.
  
  // if (user.userType === "admin") {
  //   branches = await Branch.find(); 
  // }
  
  // Skipping attendance for now or using Master?
  // User ID matches.
  if (user.userType !== "admin" && user.userType !== "superAdmin") {
    const attendance = new Attendance({
      user: user._id,
      loginTime: new Date(),
      sessionType: "normal",
    });
    await attendance.save();
  }

  const userObj = user.toObject();
  if (companyData) {
    userObj.companyData = companyData;
  }

  res.json({
    success: true,
    message: "Logged in successfully !",
    user: userObj,
    token,
    branches,
    // rolesByBranch: await getRolesUnderCurrentUser(user), // This is problematic without Tenant Models
    rolesByBranch: {}, // Temporarily disabled or empty
  });
});

export const userLogout = asyncHandler(async (req, res) => {
  if (req.userAuth.userType !== "admin") {
    const attendance = await Attendance.findOne({
      user: req.userAuth._id,
      logoutTime: null,
    });
    attendance.logoutTime = new Date();
    attendance.lastUpdate = new Date();
    await attendance.save();
  }
  res.json({ success: true, message: "Logout successfully !" });
});

export const userRegister = asyncHandler(async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    role: roleId,
    branch: branchId,
    status,
    rolePriority,
  } = req.body;

  if (!firstName || !email || !roleId || !branchId) {
    throw new Error(
      "Fill required fields: firstName, email, role, and branch!"
    );
  }

  if (rolePriority !== undefined && (isNaN(rolePriority) || rolePriority < 1)) {
    throw new Error("rolePriority must be a positive integer.");
  }

  // Check EXISTENCE in Master (Auth Source of Truth)
  const userExist = await MasterUser.findOne({ email });
  if (userExist) {
    throw new Error("User already exists with this email!");
  }
  
  // NOTE: We should also check Tenant? Assuming email uniqueness across master is sufficient.

  const Role = await req.getTenantModel("Role");
  const Branch = await req.getTenantModel("Branch");
  // const AssignmentCounter = await req.getTenantModel("AssignmentCounter"); // Use DI or lookup
  // Current AssignmentCounter import is static (removed/commented). Need dynamic.
  const AssignmentCounter = await req.getTenantModel("AssignmentCounter");

  const role = await Role.findById(roleId);
  if (!role) {
    throw new Error("Role not found!");
  }

  const branch = await Branch.findById(branchId);
  if (!branch) {
    throw new Error("Branch not found!");
  }

  const TenantUser = await req.getTenantModel("User");

  if (rolePriority) {
    const existingUserWithPriority = await TenantUser.findOne({
      role: roleId,
      branch: branchId,
      rolePriority,
      // _id: { $ne: userExist?._id }, // userExist is null here
    });

    if (existingUserWithPriority) {
      throw new Error(
        `A user with priority ${rolePriority} already exists in this role and branch. Please choose a different priority.`
      );
    }
  }

  // Check Employee Limit
  if (req.userAuth && req.userAuth.company) {
    const company = await Company.findById(req.userAuth.company);
    if (company) {
      const currentUserCount = await TenantUser.countDocuments();
      if (currentUserCount >= company.employees) {
        throw new Error(
          `Employee creation limit reached. Your plan allows only ${company.employees} employees.`
        );
      }
    }
  }

  // DUAL WRITE STRATEGY
  const sharedId = new mongoose.Types.ObjectId(); // Ensure ID matches in both DBs
  
  const userType = role.name.trim().toLowerCase() === "manager" ? "manager" : "employee";

  // 1. Create in Master (For Login)
  // We may not strictly need branch/role in Master if we rely on Tenant for that data,
  // but keeping them helps with basic references if needed.
  // However, validation in Master might fail if IDs don't exist in Master.
  // Assuming Master User schema has loose validation or IDs don't check ref validity during save.
  const masterUser = await MasterUser.create({
    _id: sharedId,
    firstName,
    lastName,
    email,
    role: roleId, // These IDs point to Tenant DB objects, might be "dangling" in Master
    branch: branchId,
    userType,
    status,
    rolePriority: rolePriority || 1,
    company: req.userAuth.company // Important: Link to Company!
  });

  // 2. Create in Tenant (For Data/Mgmt)
  const tenantUser = await TenantUser.create({
    _id: sharedId,
    firstName,
    lastName,
    email,
    role: roleId,
    branch: branchId,
    userType,
    status,
    rolePriority: rolePriority || 1,
    // company: req.userAuth.company 
  });

  if (!masterUser || !tenantUser) {
    throw new Error("Failed to register user!");
  }

  await AssignmentCounter.findOneAndUpdate(
    { branch: branchId, role: roleId },
    { $setOnInsert: { counter: 0 } },
    { upsert: true, new: true }
  );

  const temporaryPassword = generatePassword();
  const html = await emailHtml({
    body: INVITE_TEAM_MEMBER_BODY(temporaryPassword),
    type: "invite_team_member",
    branch: branch._id,
  });

  const message = {
    to: email, // Use email directly
    subject: "Your New Role Assignment & Temporary Login Password",
    html,
  };

  sendEmail(message, req.userAuth._id, req);

  const hashedPassword = await hashPassword(temporaryPassword);
  
  // Update Password in BOTH
  masterUser.password = hashedPassword;
  await masterUser.save();
  
  tenantUser.password = hashedPassword;
  await tenantUser.save();

  res.status(201).json({
    success: true,
    message: "User assigned successfully!",
    user: tenantUser, // Return Tenant User (Rich Data)
  });
});

export const getUsers = asyncHandler(async (req, res) => {
  const TenantUser = await req.getTenantModel("User");
  // Need to populate from Tenant DB
  // Since we are connected to Tenant DB, populate works normally with Tenant Models (Role, Branch)

  if (req.userAuth?.userType === "admin") {
    const users = await TenantUser.find()
      .populate({
        path: "branch",
        model: "Branch",
        populate: {
          path: "roles",
          model: "Role",
        },
      })
      .populate({ path: "role", model: "Role" })
      .select("-password");
    res.status(200).json({ success: true, message: "All users", users });
  } else {
    const branchId = req.userAuth?.branch;
    const users = await TenantUser.find({ branch: branchId })
      .populate({
        path: "branch",
        model: "Branch",
        populate: {
          path: "roles",
          model: "Role",
        },
      })
      .populate({ path: "role", model: "Role" })
      .select("-password");
    res
      .status(200)
      .json({ success: true, message: "Users in our branch", users });
  }
});

export const userUpdate = asyncHandler(async (req, res) => {
  const {
    userId,
    firstName,
    lastName,
    email,
    status,
    resetPassword,
    rolePriority,
  } = req.body;

  if (!firstName || !email || !userId) {
    throw new Error("Fill required fields !");
  }

  if (rolePriority !== undefined && (isNaN(rolePriority) || rolePriority < 1)) {
    throw new Error("rolePriority must be a positive integer.");
  }
  
  const TenantUser = await req.getTenantModel("User");
  const Role = await req.getTenantModel("Role");

  // Update Tenant User (Data)
  const updatedUser = await TenantUser.findOneAndUpdate(
    { _id: userId },
    {
      firstName,
      lastName,
      status,
    },
    { new: true, runValidators: true }
  );
  
  // Update Master User (Auth, Sync)
  const masterUser = await MasterUser.findOneAndUpdate(
      { _id: userId },
       {
      firstName,
      lastName,
      status,
    },
    { new: true }
  );


  if (updatedUser.email !== email) {
    const userExist = await MasterUser.findOne({ email });
    if (userExist) throw new Error("User with this email already exist.");
    
    updatedUser.email = email;
    await updatedUser.save();
    
    if (masterUser) {
        masterUser.email = email;
        await masterUser.save();
    }
  }
  
  if (resetPassword || updatedUser.email !== email) {
    //! Send Email Again :
    const temporaryPassword = generatePassword();
    const html = await emailHtml({
      body: INVITE_TEAM_MEMBER_RESET_PASSWORD_BODY(temporaryPassword),
      type: "invite_team_member",
      branch: updatedUser.branch,
    });
    const message = {
      to: updatedUser.email,
      subject: "Password reset",
      html,
    };
    await sendEmail(message, req.userAuth._id, req);
    const hashedPassword = await hashPassword(temporaryPassword);
    
    updatedUser.password = hashedPassword;
    await updatedUser.save();
    
    if (masterUser) {
        masterUser.password = hashedPassword;
        await masterUser.save();
    }
  }
  
  if (updatedUser.rolePriority !== rolePriority) {
    const parentRole = await Role.findById(updatedUser.role);
    if (!parentRole) throw new Error("Role not found!");

    const rolesToCheck = await Role.find({
      $or: [{ _id: parentRole._id }, { parent: parentRole._id }],
    }).select("_id");

    const roleIds = rolesToCheck.map((r) => r._id);

    const conflictingUser = await TenantUser.findOne({
      branch: updatedUser.branch,
      role: { $in: roleIds },
      rolePriority: rolePriority,
      _id: { $ne: updatedUser._id },
    });
    if (conflictingUser) {
      const previousPriority = updatedUser.rolePriority;
      updatedUser.rolePriority = rolePriority;
      conflictingUser.rolePriority = previousPriority;

      await Promise.all([updatedUser.save(), conflictingUser.save()]);
    } else {
      updatedUser.rolePriority = rolePriority;
      await updatedUser.save();
    }
    // Note: Role priority in Master might not be synced, but it's business logic mostly used in Tenant context.
  }
  res.status(201).json({
    success: true,
    message: "Team memeber updated successfully !",
    updatedUser,
  });
});

export const userProfileUpdate = asyncHandler(async (req, res, next) => {
  const _id = req?.userAuth?._id;
  const result = userProfileUpdateValidator.safeParse(req.body);
  if (!result.success) {
    const err = new Error("User profile validation error !");
    err.issues = result.error;
    next(err);
    return;
  }
  await MasterUser.findByIdAndUpdate(_id, result.data, {
    new: true,
    runValidators: true,
  });

  res
    .status(201)
    .json({ success: true, message: "Profile updated successfully !" });
});

export const changePassword = asyncHandler(async (req, res) => {
  const _id = req?.userAuth?._id;

  const { oldPassword, newPassword, confirmPassword } = req.body;

  if (newPassword !== confirmPassword) {
    throw new Error("Passwords do not match !");
  }
  const user = await MasterUser.findById(_id);
  if (!user) {
    throw new Error("User not found !");
  }
  const passwordMatch = await bcrypt.compare(oldPassword, user.password);
  if (!passwordMatch) {
    throw new Error("Old password is wrong !");
  }
  user.password = await hashPassword(newPassword);
  await user.save();

  res
    .status(201)
    .json({ success: true, message: "Password changed successfully !" });
});


export const getMyProfile = asyncHandler(async (req, res) => {
  const _id = req?.userAuth?._id;

  if (!_id) {
    throw new Error("Not authorized, no user found in request!");
  }

  // Trigger the database connection pipeline to ensure the DB connection is cached
  // and the "New database connection established" log fires as expected.
  // We do this here because we fetch the profile from Master DB below.
    await req.getTenantModel("User");
 

  // Fetch from MasterUser to get the core details (safest for account owners that may not exist in Tenant DB)
  const user = await MasterUser.findById(_id)
    .populate("company")
    .select("-password");

  if (!user) {
    throw new Error("User not found!");
  }

  // Map company to companyData similar to how login handles it natively
  const userObj = user.toObject();
  
  if (userObj.company) {
    userObj.companyData = userObj.company;
  }

  res.status(200).json({
    success: true,
    message: "User profile fetched successfully!",
    user: userObj,
  });
});
