import mongoose from "mongoose"
import { env } from "./env.js"
import conversationModel from "../models/conversation.model.js";


export async function connectDB() {
  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000 });
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
  // console.log(await conversationModel.collection.indexes());
  console.log("DB is connected");
  
}


export async function disconnectDB() {
  await mongoose.disconnect();
}