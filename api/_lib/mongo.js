// Cached MongoDB Atlas client for Vercel Serverless Functions & local Node dev.
import dns from "node:dns";
import { MongoClient } from "mongodb";

// Fix Windows local router stub resolvers that refuse mongodb+srv SRV queries.
if (!process.env.VERCEL && process.platform === "win32") {
  try { dns.setServers(["1.1.1.1", "8.8.8.8"]); } catch {}
}

const globalCache = globalThis.__pfMongoCache || (globalThis.__pfMongoCache = { client: null, promise: null });

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set in environment.");
  }
  if (!globalCache.promise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 8,
      serverSelectionTimeoutMS: 8000,
    });
    globalCache.promise = client.connect().then((c) => {
      globalCache.client = c;
      return c;
    });
  }
  const client = await globalCache.promise;
  return client.db(process.env.MONGODB_DB || "portfolio_v2");
}
