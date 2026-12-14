import mongoose from "mongoose";

declare global {
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global.mongooseCache ?? { conn: null, promise: null };
global.mongooseCache = cached;

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  if (!uri) return false;
  if (uri.includes("<db_password>")) return false;
  return true;
}

export async function connectToDatabase(): Promise<typeof mongoose | null> {
  if (!isMongoConfigured()) {
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  const uri = process.env.MONGODB_URI!;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        dbName: "dabasDev-portfolio",
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => m)
      .catch((err) => {
        cached.promise = null;
        console.error("MongoDB connection error:", err);
        return null as unknown as typeof mongoose;
      });
  }

  const conn = await cached.promise;
  if (!conn) {
    return null;
  }

  cached.conn = conn;
  return conn;
}
