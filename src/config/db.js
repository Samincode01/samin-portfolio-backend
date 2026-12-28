import mongoose from "mongoose";
import { env } from "./env.js";

mongoose.set("strictQuery", true);

const cached = (globalThis._mongooseCache ??= {
  conn: null,
  promise: null,
});

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(env.MONGODB_URI, {
        autoIndex: !env.isProduction,
        bufferCommands: false,
      })
      .then((m) => {
        console.log(
          `MongoDB connected: ${m.connection.host}/${m.connection.name}`
        );
        return m.connection;
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export function getMongoClient() {
  return mongoose.connection.getClient();
}

export function getNativeDb() {
  return mongoose.connection.getClient().db();
}

export async function disconnectDB() {
  cached.conn = null;
  cached.promise = null;
  await mongoose.disconnect();
}
