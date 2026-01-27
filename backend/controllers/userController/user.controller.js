import asyncHandler from "express-async-handler";
import { User } from "../../models/User/user.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/generateToken.js";
import { Role } from "../../models/Role/role.js";
import { Branch } from "../../models/Branch/branch.js";
import {
  generatePassword,
  hashPassword,
} from "../../utils/generatePassword.js";
import { emailHtml, sendEmail } from "../../utils/sendEmail.js";
import { userProfileUpdateValidator } from "../../validators/user.validate.js";
import { Attendance } from "../../models/Reports/attendance.js";
import { getChildrens } from "../../middlewares/dataAccessRoles.js";
import { AssignmentCounter } from "../../models/AssignmentCounter/assignmentCounter.js";
import { Query } from "../../models/Query/query.js";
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
  const { queryId } = req.params;
  if (!queryId) throw new Error("Query id is required !");

  const currentUser = await User.findById(req.userAuth._id)
    .populate({ path: "role", model: "Role" })
    .select("_id firstName lastName role");

  if (!currentUser) throw new Error("Unauthorized");

  const query = await Query.findById(queryId).populate({
    path: "assignTo",
    model: "User",
    select: "_id firstName lastName role",
    populate: {
      path: "role",
      model: "Role",
    },
  });

  const users = [currentUser, ...query.assignTo];

  const userType = req.userAuth.userType;

  if (userType === "admin") {
    const manager = await User.findOne({
      userType: "manager",
      branch: query.branch,
    })
      .populate({ path: "role", model: "Role" })
      .select("_id firstName lastName role");
    users.push(manager);
  }
  res.status(200).json({
    success: true,
    message: "Users related this query fetched",
    users,
  });
});

export const userLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new Error("email & password required !");
  }
  const user = await User.findOne({ email })
    .populate({
      path: "branch",
      model: "Branch",
      populate: {
        path: "roles",
        model: "Role",
      },
    })
    .populate({ path: "role", model: "Role" });
  if (!user) {
    throw new Error("Invalid Credentials !");
  }
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw new Error("Invalid Credentials !");
  }
  const token = generateToken(user);
  let branches = null;
  if (user.userType === "admin") {
    branches = await Branch.find();
  }
  // Super Admin and Admin don't track attendance
  if (user.userType !== "admin" && user.userType !== "superAdmin") {
    const attendance = new Attendance({
      user: user._id,
      loginTime: new Date(),
      sessionType: "normal",
    });
    await attendance.save();
  }

  res.json({
    success: true,
    message: "Logged in successfully !",
    user,
    token,
    branches,
    rolesByBranch: await getRolesUnderCurrentUser(user),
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

  const userExist = await User.findOne({ email });
  if (userExist) {
    throw new Error("User already exists with this email!");
  }

  const role = await Role.findById(roleId);
  if (!role) {
    throw new Error("Role not found!");
  }

  const branch = await Branch.findById(branchId);
  if (!branch) {
    throw new Error("Branch not found!");
  }

  if (rolePriority) {
    const existingUserWithPriority = await User.findOne({
      role: roleId,
      branch: branchId,
      rolePriority,
      _id: { $ne: userExist?._id },
    });

    if (existingUserWithPriority) {
      throw new Error(
        `A user with priority ${rolePriority} already exists in this role and branch. Please choose a different priority.`
      );
    }
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    role: roleId,
    branch: branchId,
    userType:
      role.name.trim().toLowerCase() === "manager" ? "manager" : "employee",
    status,
    rolePriority: rolePriority || 1,
  });

  if (!user) {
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
    to: user.email,
    subject: "Your New Role Assignment & Temporary Login Password",
    html,
  };

  sendEmail(message, req.userAuth._id);

  const hashedPassword = await hashPassword(temporaryPassword);
  user.password = hashedPassword;
  await user.save();

  res.status(201).json({
    success: true,
    message: "User assigned successfully!",
    user,
  });
});

export const getUsers = asyncHandler(async (req, res) => {
  if (req.userAuth?.userType === "admin") {
    const users = await User.find()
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
    const users = await User.find({ branch: branchId })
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

  const updatedUser = await User.findOneAndUpdate(
    { _id: userId },
    {
      firstName,
      lastName,
      status,
    },
    { new: true, runValidators: true }
  );
  if (updatedUser.email !== email) {
    const userExist = await User.findOne({ email });
    if (userExist) throw new Error("User with this email already exist.");
    updatedUser.email = email;
    await updatedUser.save();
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
    await sendEmail(message, req.userAuth._id);
    const hashedPassword = await hashPassword(temporaryPassword);
    updatedUser.password = hashedPassword;
    await updatedUser.save();
  }
  if (updatedUser.rolePriority !== rolePriority) {
    const parentRole = await Role.findById(updatedUser.role);
    if (!parentRole) throw new Error("Role not found!");

    const rolesToCheck = await Role.find({
      $or: [{ _id: parentRole._id }, { parent: parentRole._id }],
    }).select("_id");

    const roleIds = rolesToCheck.map((r) => r._id);

    const conflictingUser = await User.findOne({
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
  await User.findByIdAndUpdate(_id, result.data, {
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
  const user = await User.findById(_id);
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
