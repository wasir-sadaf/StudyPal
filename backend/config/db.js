import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { env } from "./env.js";

let memoryServer;

const connectWithUri = async (uri) => {
  await mongoose.connect(uri);
  return uri;
};

export const connectDatabase = async () => {
  if (!env.mongoUri && !env.useInMemoryDb) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (env.useInMemoryDb) {
    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: "studypal"
      }
    });
    const memoryUri = memoryServer.getUri();
    await connectWithUri(memoryUri);
    return {
      uri: memoryUri,
      mode: "memory"
    };
  }

  await connectWithUri(env.mongoUri);
  return {
    uri: env.mongoUri,
    mode: "external"
  };
};
