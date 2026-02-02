import { Company } from "../models/Company/company.js";
import { getTenantModel } from "../utils/connectionManager.js";
import mongoose from "mongoose";    

/**
 * Middleware to resolve the tenant's database connection.
 * Must be used AFTER isLoggedIn middleware.
 */
export const tenantResolver = async (req, res, next) => {
  try {
    // 1. Ensure user is logged in
    if (!req.userAuth) {
      return next(); // Or return error if strict, but let isLoggedIn handle auth failures
    }

    // 2. Get Company ID from user
    const companyId = req.userAuth.company?._id || req.userAuth.company;

    // Check if SuperAdmin - bypass tenant resolution and use default connection
    if (req.userAuth.userType === "superAdmin") {
      req.getTenantModel = async (modelName, schema) => {
        // Return model from default connection (Master DB)
        // If schema is provided, ensure it's registered if not properly done by mongoose.model() elsewhere 
        // But for Master DB, models are usually static imports. 
        // However, to keep controller code consistent (await req.getTenantModel...), we return the mongoose model.
        if (mongoose.models[modelName]) {
          return mongoose.model(modelName);
        }
        if (schema) {
          return mongoose.model(modelName, schema);
        }
        throw new Error(`Model ${modelName} not found on Master DB`);
      };
      // Attach dummy tenant info or master info
      req.tenant = {
        id: "master",
        name: "SuperAdmin Master Access",
        dbUri: process.env.DB_URI
      };
      return next();
    }

    if (!companyId) {
      console.log("TenantResolver: No Company ID found for user.");
      // If user has no company (e.g. SuperAdmin?), they might rely on default connection
      // or we might want to throw an error depending on business logic.
      // For now, we'll proceed. The controller should handle "client not found" or similar.
      // Or we can attach a helper that throws if used.
      req.getTenantModel = () => { throw new Error("User does not belong to a company"); };
      return next();
    }

    // 3. Fetch Company details (specifically DB_URI)
    // We use the default connection (Master DB) to find the company
    const company = await Company.findById(companyId).select("DB_URI name");

    if (!company || !company.DB_URI) {
       console.error(`Company not found or no DB_URI for company ID: ${companyId}`);
       // Fallback or error? Let's error for safety.
       const error = new Error("Company configuration missing database URI");
       error.status = 500;
       return next(error);
    }

    // 4. Attach helper to request
    // This helper allows controllers to get models connected to this specific company's DB
    req.getTenantModel = async (modelName, schema) => {
      return await getTenantModel(company.DB_URI, modelName, schema);
    };

    req.tenant = {
      id: company._id,
      name: company.name,
      dbUri: company.DB_URI
    };

    next();

  } catch (error) {
    console.error("Tenant Resolver Error:", error);
    next(error);
  }
};
