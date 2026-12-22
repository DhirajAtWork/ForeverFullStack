import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  try {
    const baseUrl = process.env.MONGODB_URL?.replace(/\/+$/, "");

    await mongoose.connect(`${baseUrl}/e-commerce`, {
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = true;
    console.log("DB Connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

export default connectDB;