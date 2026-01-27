import mongoose from "mongoose";

/**
 * Initializes a new tenant database with all existing schemas.
 * @param {string} dbUri - The connection string for the new tenant database.
 */
export const initializeTenantDatabase = async (dbUri) => {
  let connection;
  try {
    console.log(`Initializing tenant database at: ${dbUri}`);

    // 1. Establish a separate connection to the new DB
    connection = await mongoose.createConnection(dbUri).asPromise();
    console.log("Connected to tenant DB.");

    // 2. Get all registered model names from the main connection
    // Note: This assumes all models are already loaded/registered in the main application instance
    const modelNames = mongoose.modelNames();

    // 3. Loop through each model and create the collection in the new DB
    for (const modelName of modelNames) {
      // Skip models that should NOT be in the tenant DB if any (e.g., Company, User might remain global?)
      // For now, based on requirements, we copy ALL schemas.
      // Ideally, 'Company' might not be needed in the tenant DB, but having it doesn't hurt.
      
      const mainModel = mongoose.model(modelName);
      
      // Create a model bound to the NEW connection
      // We pass the schema from the main model
      const tenantModel = connection.model(modelName, mainModel.schema);

      // Force creation of the collection
      await tenantModel.createCollection();
      console.log(`Created collection for: ${modelName}`);
    }

    console.log("Tenant database initialized successfully.");
  } catch (error) {
    console.error("Error initializing tenant database:", error);
    // We might NOT want to throw here to avoid failing the whole request if DB creation fails,
    // but usually, this is critical.
    throw error;
  } finally {
    // 4. Close the connection
    if (connection) {
      await connection.close();
      console.log("Tenant DB connection closed.");
    }
  }
};
