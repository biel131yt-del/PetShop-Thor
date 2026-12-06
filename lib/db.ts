import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

const globalForPg = globalThis as typeof globalThis & { thorPool?: Pool };

export function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForPg.thorPool) {
    globalForPg.thorPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 5_000,
      connectionTimeoutMillis: 5_000,
      ssl: { rejectUnauthorized: false },
    });
    attachDatabasePool(globalForPg.thorPool);
  }
  return globalForPg.thorPool;
}

