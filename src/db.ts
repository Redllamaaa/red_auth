import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

// Lazy: `next build` imports route modules without runtime env vars, so the
// check runs on first query, not at import. Neon HTTP holds no connection
// between requests. Vercel's Neon integration prefixes the env var with the
// database name, hence the fallback.
export function lazyDb<S extends Record<string, unknown> = Record<string, never>>(schema?: S) {
  let database: NeonHttpDatabase<S> | undefined;
  return new Proxy({} as NeonHttpDatabase<S>, {
    get(_, prop) {
      const url = process.env.DATABASE_URL ?? process.env.red_watchlist_DATABASE_URL;
      if (!url) throw new Error("DATABASE_URL is not set");
      database ??= drizzle(neon(url), { schema }) as NeonHttpDatabase<S>;
      const value = Reflect.get(database, prop, database);
      return typeof value === "function" ? value.bind(database) : value;
    },
  });
}

export const db = lazyDb();
