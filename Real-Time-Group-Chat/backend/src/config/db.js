import mongoose from "mongoose"
import { env } from "./env.js"


export async function connectDB() {
  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000 });
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
  console.log("DB is connected");
  
}


export async function disconnectDB() {
  await mongoose.disconnect();
}