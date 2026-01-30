
const BASE_URL = "http://127.0.0.1:3000/api/v1"; 

const testGetAdmins = async () => {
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

    // 2. Get All Admins and Companies
    console.log("Fetching All Admins and Companies...");
    const getRes = await fetch(`${BASE_URL}/companies/all`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const getData = await getRes.json();
    console.log("Response Status:", getRes.status);

    if (getRes.status === 200 && getData.success) {
      console.log("✅ Successfully fetched admins and companies!");
      console.log(`Count: ${getData.count}`);
      console.log("Admins:", JSON.stringify(getData.admins, null, 2));
    } else {
      console.error("❌ Failed to fetch admins:", getData);
    }

  } catch (error) {
    console.error("Error:", error);
  }
};

testGetAdmins();
