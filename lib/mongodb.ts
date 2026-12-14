import mongoose from "mongoose";

declare global {
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose | null> | null;
        lastFailedAt?: number;
      }
    | undefined;
}

const cached = global.mongooseCache ?? { conn: null, promise: null };
global.mongooseCache = cached;

const FAILURE_COOLDOWN_MS = 15000;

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

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (
    cached.lastFailedAt &&
    Date.now() - cached.lastFailedAt < FAILURE_COOLDOWN_MS
  ) {
    return null;
  }

  const uri = process.env.MONGODB_URI!;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        dbName: "dabasDev-portfolio",
        bufferCommands: false,
        serverSelectionTimeoutMS: 2500,
        connectTimeoutMS: 2500,
      })
      .then((m) => {
        cached.lastFailedAt = undefined;
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        cached.lastFailedAt = Date.now();
        console.error("MongoDB connection error:", err);
        return null;
      });
  }

  const conn = await cached.promise;
  if (!conn) {
    cached.promise = null;
    return null;
  }

  cached.conn = conn;
  return conn;
}
