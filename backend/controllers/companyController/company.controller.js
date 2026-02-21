import asyncHandler from "express-async-handler";
import { Company } from "../../models/Company/company.js";
import { User } from "../../models/User/user.js";
import { hashPassword } from "../../utils/generatePassword.js";

import { initializeTenantDatabase } from "../../services/tenant.service.js";

// Helper: compute subscription end date from plan
const getSubscriptionEndDate = (plan, startDate) => {
  const end = new Date(startDate);
  if (plan === "free_trial") {
    end.setDate(end.getDate() + 7);
  } else if (plan === "6_months") {
    end.setMonth(end.getMonth() + 6);
  } else if (plan === "yearly") {
    end.setFullYear(end.getFullYear() + 1);
  }
  return end;
};

export const createCompanyAndAdmin = asyncHandler(async (req, res) => {
  const {
    companyName,
    companyEmail,
    companyMobile,
    companyAddress,
    companyBranch,
    companyEmployees,
    adminFirstName,
    adminLastName,
    adminEmail,
    adminPassword,
    adminMobile,
    subscriptionPlan,
  } = req.body;

  let dbUri = req.body.dbUri;

  if (
    !companyName ||
    !companyEmail ||
    !companyBranch ||
    !companyEmployees ||
    !adminFirstName ||
    !adminEmail ||
    !adminPassword ||
    !subscriptionPlan
  ) {
    throw new Error("Please fill all required fields for Company and Admin.");
  }

  const validPlans = ["free_trial", "6_months", "yearly"];
  if (!validPlans.includes(subscriptionPlan)) {
    throw new Error("Invalid subscription plan. Choose: free_trial, 6_months, or yearly.");
  }

  // Auto-generate DB URI if not provided
  if (!dbUri) {
     const dbName = companyName.replace(/[^a-zA-Z0-9]/g, "_").toLowerCase();
     // Ensure we use the same host as the main DB if possible, or default to localhost
     // Assuming standard connection string format: mongodb://host:port/dbname
     const mainDbUri = process.env.DB_URI || "mongodb://localhost:27017/test";
     const dbBase = mainDbUri.substring(0, mainDbUri.lastIndexOf("/")); 
     dbUri = `${dbBase}/${dbName}`;
     console.log(`Auto-generated DB URI: ${dbUri}`);
  }

  // Check if Company exists (by email or DB_URI)
  const companyExists = await Company.findOne({
    $or: [{ email: companyEmail }, { DB_URI: dbUri }],
  });
  if (companyExists) {
    throw new Error("Company with this email or DB URI already exists.");
  }

  // Check if Admin User exists
  const userExists = await User.findOne({ email: adminEmail });
  if (userExists) {
    throw new Error("User with this email already exists.");
  }

  // 2. Create Company
  const subscriptionStart = new Date();
  const subscriptionEnd = getSubscriptionEndDate(subscriptionPlan, subscriptionStart);

  const company = await Company.create({
    name: companyName,
    email: companyEmail,
    mobile: companyMobile,
    DB_URI: dbUri,
    address: companyAddress,
    branch: companyBranch,
    employees: companyEmployees,
    status: "active",
    subscription: {
      plan: subscriptionPlan,
      startDate: subscriptionStart,
      endDate: subscriptionEnd,
    },
  });

  if (!company) {
    throw new Error("Failed to create Company.");
  }

  // 3. Create Admin User
  const hashedPassword = await hashPassword(adminPassword);

  const adminUser = await User.create({
    firstName: adminFirstName,
    lastName: adminLastName,
    email: adminEmail,
    password: hashedPassword,
    mobile: adminMobile,
    userType: "admin",
    company: company._id,
    superAdmin: req.userAuth._id, // Link to the Super Admin who created this
    status: "active",
    rolePriority: 1, // Default priority
  });

  if (!adminUser) {
    // Rollback company creation if user creation fails
    await Company.findByIdAndDelete(company._id);
    throw new Error("Failed to create Admin user.");
  }

  // 4. Initialize Tenant Database (Create Collections)
  // We do this AFTER ensuring both Company and Admin are created in the main DB
  try {
     await initializeTenantDatabase(dbUri);
  } catch (error) {
     // If tenant DB creation fails, do we rollback everything?
     // For now, let's just log it and maybe warn the user, or rollback.
     // Decided to Rollback for safety to ensure consistent state.
     console.error("Failed to initialize tenant DB, rolling back company/admin:", error);
     await User.findByIdAndDelete(adminUser._id);
     await Company.findByIdAndDelete(company._id);
     throw new Error(`Failed to initialize new company database: ${error.message}`);
  }

  res.status(201).json({
    success: true,
    message: "Company and Admin created successfully.",
    company,
    admin: {
      _id: adminUser._id,
      firstName: adminUser.firstName,
      email: adminUser.email,
      company: adminUser.company,
      superAdmin: adminUser.superAdmin,
    },
  });
});


export const getAllAdminsAndCompanies = asyncHandler(async (req, res) => {
  const admins = await User.find({ userType: "admin" })
    .populate("company")
    .select("-password"); // Exclude password for security

  if (!admins || admins.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No admins found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "All admins and companies fetched successfully.",
    count: admins.length,
    admins,
    // If the user wants specific formatting, we can map it here, but raw populated data is usually best for flexibility.
  });
});

export const toggleCompanyStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const company = await Company.findById(id);

  if (!company) {
    res.status(404);
    throw new Error("Company not found");
  }

  company.status = company.status === "active" ? "inactive" : "active";
  await company.save();

  res.status(200).json({
    success: true,
    message: `Company status updated to ${company.status}`,
    company,
  });
});

export const updateCompany = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { branch, employees } = req.body;

  const company = await Company.findById(id);

  if (!company) {
    res.status(404);
    throw new Error("Company not found");
  }

  if (branch) company.branch = branch;
  if (employees) company.employees = employees;

  await company.save();

  res.status(200).json({
    success: true,
    message: "Company updated successfully",
    company,
  });
});
