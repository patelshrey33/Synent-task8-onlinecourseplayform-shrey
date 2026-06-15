import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message || error);
    // Do not exit the process here so the server can run in environments
    // where MongoDB isn't available (helps with quick frontend dev and demos).
    // The application should still handle DB errors where operations occur.
  }
};

export default connectDB;
