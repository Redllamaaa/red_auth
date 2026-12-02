import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

// Created on first query, not at import, so `next build` works without the
// database URL. Neon HTTP holds no connection between requests.
function createDb() {
  const connectionString = process.env.red_watchlist_DATABASE_URL;
  if (!connectionString) throw new Error("red_watchlist_DATABASE_URL is not set");
  return drizzle(neon(connectionString));
}

let database: ReturnType<typeof createDb> | undefined;

export function getDb() {
  return (database ??= createDb());
}
