import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  try {
    mongoose.connection.on("connected", () => {
      console.log("DB Connected successfully");
    });

    const baseUrl = process.env.MONGODB_URL?.replace(/\/+$/, "");

    await mongoose.connect(`${baseUrl}/e-commerce`, {
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = true;
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

export default connectDB;