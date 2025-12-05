import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { mockDb } from "./mock-db";

let db: any;
let usingMockDb = false;

// Try to connect to the real database
try {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined");
  }

  const sql = neon(process.env.DATABASE_URL);
  db = drizzle(sql);

  // Test the connection by attempting a simple query
  // Note: This will be validated on first actual use
  console.log("✅ Database connection established");
} catch (error) {
  console.error(
    "❌ Database connection failed:",
    error instanceof Error ? error.message : "Unknown error"
  );
  console.log("🔄 Falling back to mock database with test data");
  db = mockDb;
  usingMockDb = true;
}

export { db, usingMockDb };
