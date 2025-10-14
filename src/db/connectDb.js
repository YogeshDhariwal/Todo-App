import mongoose from "mongoose"

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/TaskManager", {
      useNewUrlParser: true,
    });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Exit process with failure
  }
};

export default connectDb;