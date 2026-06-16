import mongoose from "mongoose";
const url = process.env.MONGODBURL;

const connectDB = async () => {
  try {
    await mongoose.connect(url, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: "majority",
    });
    console.log("✓ MongoDB connected successfully");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    console.log("Retrying connection...");
    // Retry connection after 5 seconds
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
