import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(ENV.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MONGO DB BAĞLANDI");
  } catch (error) {
    console.error("❌ MONGO DB BAĞLANTI HATASI:", error.message);
    process.exit(1);
  }
};