import { Company } from "../models/Company/company.js";
import { getTenantModel } from "../utils/connectionManager.js";
import mongoose from "mongoose";

/**
 * Middleware to resolve the tenant's database connection.
 * Must be used AFTER isLoggedIn middleware.
 */
export const tenantResolver = async (req, res, next) => {
  try {
    if (!req.userAuth) {
      return next();
    }

    let companyId;

    //  SUPER ADMIN → by header company OR Default Master DB
    if (req.userAuth.userType === "superAdmin") {
      const headerCompanyId = req.headers["x-company-id"];

      if (headerCompanyId) {
        // If header is present, use it to masquerade as that tenant
        companyId = headerCompanyId;
      } else {
        // Fallback to MASTER DB (Default)
        // This allows SuperAdmins to view the dashboard without selecting a specific tenant
        req.getTenantModel = async (modelName, schema) => {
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
          dbUri: process.env.DB_URI,
        };
        return next();
      }
    }
    // ADMIN / OTHERS → by token company
    else {
      companyId = req.userAuth.company?._id || req.userAuth.company;
    }

    // No company selected
    if (!companyId) {
      const err = new Error("Company ID missing for tenant resolution");
      err.status = 400;
      return next(err);
    }

    // Fetch company from MASTER DB
    const company = await Company.findById(companyId).select("DB_URI name");

    if (!company || !company.DB_URI) {
      const err = new Error("Company not found or DB_URI missing");
      err.status = 500;
      return next(err);
    }

    // Attach tenant model resolver
    req.getTenantModel = async (modelName, schema) => {
      return await getTenantModel(company.DB_URI, modelName, schema);
    };

    // Attach tenant info
    req.tenant = {
      id: company._id,
      name: company.name,
      dbUri: company.DB_URI,
    };

    next();
  } catch (error) {
    console.error("Tenant Resolver Error:", error);
    next(error);
  }
};
