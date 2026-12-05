import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DB = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __vcareDb?: DB };

/**
 * Lazily create one connection pool per server instance.
 * `prepare: false` keeps it compatible with pooled connection strings
 * (Neon pooler, Supabase transaction pooler) used on Vercel.
 */
export function getDb(): DB {
  if (globalForDb.__vcareDb) return globalForDb.__vcareDb;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const client = postgres(url, { prepare: false, max: 5 });
  const db = drizzle(client, { schema });
  globalForDb.__vcareDb = db;
  return db;
}

export { schema };
