import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config();

const connection = process.env.connection_url;

const dbConnect = async () => {
  try {
    await mongoose.connect(connection);
    console.log("✅ Database Connected Successfully!");
  } catch (error) {
    console.log("❌ Database connection failed:", error.message);
  }
};

export default dbConnect; // ✅ use export default
