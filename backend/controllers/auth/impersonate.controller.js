import asyncHandler from "express-async-handler";
import { User as MasterUser } from "../../models/User/user.js";
import { Company } from "../../models/Company/company.js";
import { generateToken } from "../../utils/generateToken.js";

export const impersonateAdmin = asyncHandler(async (req, res) => {
  console.log("IMPERSONATE HIT");
  console.log("AUTH USER:", req.userAuth);
  console.log("BODY:", req.body);

  if (!req.userAuth || req.userAuth.userType !== "superAdmin") {
    res.status(403);
    throw new Error("Only super admin can impersonate");
  }

  const { companyId } = req.body;
  if (!companyId) {
    res.status(400);
    throw new Error("companyId missing");
  }

  const company = await Company.findById(companyId);
  if (!company) {
    res.status(404);
    throw new Error("Company not found");
  }

  const adminUser = await MasterUser.findOne({
    company: companyId,
    userType: "admin",
  }).select("-password");

  if (!adminUser) {
    res.status(404);
    throw new Error("Admin not found for this company");
  }

  const token = generateToken({
    _id: adminUser._id,
    userType: adminUser.userType,
    company: adminUser.company,
    impersonated: true,
    impersonatedBy: req.userAuth._id,
  });

  res.status(200).json({
    success: true,
    user: {
      ...adminUser.toObject(),
      impersonated: true,
      impersonatedBy: req.userAuth._id,
    },
    token,
    branches: null,
    rolesByBranch: {},
  });
});
