

const BASE_URL = "http://127.0.0.1:3000/api/v1"; // Updated to port 3000 as per .env
import mongoose from "mongoose";

const test = async () => {
  try {
    // 1. Login as Super Admin
    console.log("Logging in as Super Admin...");
    const loginRes = await fetch(`${BASE_URL}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "superadmin@travelcrm.com",
        password: "superadmin123",
      }),
    });

    const loginData = await loginRes.json();
    if (!loginData.success) {
      console.error("Login failed:", loginData);
      return;
    }
    console.log("Login successful. Token received.");
    const token = loginData.token;

    // 2. Create Company & Admin
    console.log("Creating Company & Admin (without providing DB URI)...");
    const timestamp = Date.now();
    const companyName = `soham travel${timestamp}`;
    
    const createRes = await fetch(`${BASE_URL}/companies/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        companyName: companyName,
        companyEmail: `sohamtravel${timestamp}@test.com`,
        companyMobile: "1234567890",
        dbUri: `mongodb://localhost:27017/test_db_${companyName.replace(/ /g, '_')}`,
        companyAddress: "123 Test St",
        adminFirstName: "soham",
        adminLastName: "admin",
        adminEmail: `sohamadmin${timestamp}@test.com`,
        adminPassword: "soham123",
        adminMobile: "9876543210",
      }),
    });

    const createData = await createRes.json();
    console.log("Create Response Status:", createRes.status);
    
    if (createData.success) {
      console.log("✅ Company and Admin created successfully!");
      console.log("Generated Company:", createData.company);
      
      const generatedUri = createData.company.DB_URI;
      console.log(`Generated DB URI: ${generatedUri}`);

      if (!generatedUri.includes(companyName.replace(/[^a-zA-Z0-9]/g, "_").toLowerCase())) {
          console.error("❌ DB URI does not contain formatted company name.");
      }

      // 3. Verify Database Creation (Optional - requires mongoose)
      console.log("Verifying Tenant Database existence...");
      try {
        const conn = await mongoose.createConnection(generatedUri).asPromise();
        const collections = await conn.db.listCollections().toArray();
        console.log(`✅ Tenant DB connected. Found ${collections.length} collections.`);
        if (collections.length > 0) {
            console.log("Sample collections:", collections.map(c => c.name).slice(0, 5));
        } else {
            console.warn("⚠️ No collections found in tenant DB! (This might be an issue)");
        }
        await conn.close();
      } catch (dbErr) {
        console.error("❌ Failed to connect to new Tenant DB:", dbErr);
      }

    } else {
      console.error("❌ Creation failed:", createData);
    }
  } catch (error) {
    console.error("Error:", error);
  }
};

test();
