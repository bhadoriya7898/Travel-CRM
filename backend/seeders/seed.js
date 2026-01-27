import mongoose from "mongoose";
import { config } from "dotenv";
import { User } from "../models/User/user.js";
import bcrypt from "bcryptjs"; 

config();

import { hashPassword } from "../utils/generatePassword.js";

const seed = async () => {
  try {

    await mongoose.connect(process.env.DB_URI);
    console.log("Connected to DB for Seeding");


    const existingSeed = await User.findOne({ userType: "superAdmin" });
    if (existingSeed) {
      console.log("Super Admin already exists.");
      process.exit(0);
    }


    const encryptedPassword = await hashPassword("superadmin123");
    
    const superAdminData = {
      firstName: "Super",
      lastName: "Admin",
      email: "superadmin@travelcrm.com",
      password: encryptedPassword,
      userType: "superAdmin",
      status: "active",
      rolePriority: 0,
    };

    const superAdmin = new User(superAdminData);
    await superAdmin.save();

    console.log("Super Admin created successfully:");
    console.log("Email: superadmin@travelcrm.com");
    console.log("Password: superadmin123");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding Super Admin:", error);
    process.exit(1);
  }
};

seed();
