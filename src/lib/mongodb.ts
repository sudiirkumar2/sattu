import { MongoClient, Db } from "mongodb";

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

/**
 * Gets environment variables (works in both Node.js and browser)
 */
function getEnvVar(key: string, defaultValue?: string): string | undefined {
  // Check if running in Node.js (server)
  if (typeof process !== 'undefined' && process.env !== undefined) {
    return process.env[key] || defaultValue;
  }
  // Browser (Vite)
  return (import.meta as any).env?.[key] || defaultValue;
}

/**
 * Connects to MongoDB and returns the database instance
 * Uses connection caching to avoid multiple connections
 */
export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // Get environment variables at runtime, not at module load time
  const MONGODB_URI = getEnvVar('VITE_MONGODB_URI');
  const DB_NAME = getEnvVar('VITE_MONGODB_DB_NAME', 'serene_saffron');

  if (!MONGODB_URI) {
    throw new Error(
      "MongoDB URI is not defined in environment variables"
    );
  }

  const client = await MongoClient.connect(MONGODB_URI);
  const db = client.db(DB_NAME);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}
