import "dotenv/config";

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

declare global {
  var __bewearPool: Pool | undefined;
}

const connectionString = process.env.DATABASE_URL?.trim().replace(/^['"]|['"]$/g, "");

const pool =
  globalThis.__bewearPool ??
  new Pool({
    connectionString,
    max: 3,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__bewearPool = pool;
}

export const db = drizzle(pool, {
  schema,
});
