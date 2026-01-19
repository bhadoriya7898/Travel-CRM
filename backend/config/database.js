import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("Successfully connected to db");
  } catch (error) {
    console.log("Error connecting to DB");
    console.log(error);
  }
};

export default connectDB;
