import mongoose from "mongoose";
import { clientSchema } from "../models/Client/client.js";
import { userSchema } from "../models/User/user.js";
import { roleSchema } from "../models/Role/role.js";
import { branchSchema } from "../models/Branch/branch.js";
import { querySchema } from "../models/Query/query.js";
import { followupSchema } from "../models/Followup/followup.js";

import { corporateSchema } from "../models/Corporate/corporate.js";
import { agentSchema } from "../models/Agent/agent.js";
import { leadSourceSchema } from "../models/AdminSettings/leadSource.js";
import { emailSchema } from "../models/Email/email.js";
import { paymentLinkSchema } from "../models/PaymentLink/paymentLink.js";
import { salesTargetSchema } from "../models/SalesTarget/salesTarget.js";
import { apiTokenSchema } from "../models/ApiToken/apiToken.js";
import { assignmentCounterSchema } from "../models/AssignmentCounter/assignmentCounter.js";
import { expenseSchema } from "../models/Expense/expense.js";
import { weatherSettingSchema } from "../models/AdminSettings/weatherSetting.js";
import { itinerarySchema } from "../models/Itinerary/itinerary.js";
import { organisationSettingsSchema as organisationSettingSchema } from "../models/OrganisationSettings/organisationSettings.js";
import { defaultSettingsSchema as defaultSettingSchema } from "../models/DefaultSettings/defaultSettings.js";
import { inclusionExclusionSchema } from "../models/inclusionExclusion/inclusionExclusion.js";
import { additionalFeaturesSchema } from "../models/AdminSettings/additionalFeatures.js";
import { destinationSchema } from "../models/AdminSettings/destination.js";
import { activitySchema } from "../models/AdminSettings/activity.js";
import { currencySchema } from "../models/AdminSettings/currency.js";
import { dayItinerarySchema } from "../models/AdminSettings/dayItinerary.js";
import { emailTemplateSchema } from "../models/AdminSettings/emailTemplate.model.js";
import { hotelSchema } from "../models/AdminSettings/hotel.js";
import { mailSettingSchema } from "../models/AdminSettings/mailSetting.js";
import { mealPlanSchema } from "../models/AdminSettings/mealPlan.js";
import { packageThemeSchema } from "../models/AdminSettings/packageTheme.js";
import { roomTypeSchema } from "../models/AdminSettings/roomType.js";
import { supplierSchema } from "../models/AdminSettings/supplier.js";
import { taxSchema } from "../models/AdminSettings/tax.js";
import { transferSchema } from "../models/AdminSettings/transfer.js";

const connections = {};

const schemas = {
  Client: clientSchema,
  User: userSchema,
  Role: roleSchema,
  Branch: branchSchema,
  Query: querySchema,
  Followup: followupSchema,
  Corporate: corporateSchema,
  Agent: agentSchema,
  LeadSource: leadSourceSchema,
  Email: emailSchema,
  PaymentLink: paymentLinkSchema,
  SalesTarget: salesTargetSchema,
  ApiToken: apiTokenSchema,
  AssignmentCounter: assignmentCounterSchema,
  Expense: expenseSchema,
  WeatherSetting: weatherSettingSchema,
  Itinerary: itinerarySchema,
  OrganisationSetting: organisationSettingSchema,
  DefaultSetting: defaultSettingSchema,
  InclusionExclusion: inclusionExclusionSchema,
  AdditionalFeature: additionalFeaturesSchema,
  Destination: destinationSchema,
  Activity: activitySchema,
  Currency: currencySchema,
  DayItinerary: dayItinerarySchema,
  EmailTemplate: emailTemplateSchema,
  Hotel: hotelSchema,
  MailSetting: mailSettingSchema,
  MealPlan: mealPlanSchema,
  PackageTheme: packageThemeSchema,
  RoomType: roomTypeSchema,
  Supplier: supplierSchema,
  Tax: taxSchema,
  Transfer: transferSchema,
};

/**
 * Returns a model connected to the specific tenant's database.
 * @param {string} dbUri - The database URI for the tenant.
 * @param {string} modelName - The name of the model (e.g., 'Client').
 * @param {mongoose.Schema} schema - The schema for the model. Optional if already registered.
 * @returns {mongoose.Model} - The Mongoose model connected to the tenant DB.
 */
export const getTenantModel = async (dbUri, modelName, schema) => {
  if (!dbUri) {
    throw new Error("Database URI is required to get tenant model");
  }

  // 1. Check if we already have a connection for this URI
  let connection = connections[dbUri];

  // 2. If not, create a new connection and register all schemas
  if (!connection) {
    try {
      connection = await mongoose.createConnection(dbUri).asPromise();
      connections[dbUri] = connection;
      console.log(`New database connection established for: ${dbUri}`);

      // Register all schemas on this new connection
      Object.keys(schemas).forEach((name) => {
        connection.model(name, schemas[name]);
      });

    } catch (error) {
      console.error(`Failed to connect to tenant DB: ${dbUri}`, error);
      throw error;
    }
  }

  // 3. Return the model from this specific connection
  // If the model is already registered (which it should be), this returns it.
  // If schema is provided and it's not registered, it registers it.
  if (connection.models[modelName]) {
    return connection.model(modelName);
  }
 
  // Fallback if we request a model that wasn't in our pre-registration list but schema is passed
  if (schema) {
      return connection.model(modelName, schema);
  }

  throw new Error(`Model ${modelName} not found on tenant connection and no schema provided`);
};
