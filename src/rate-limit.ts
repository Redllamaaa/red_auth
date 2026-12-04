// Fixed-window counters in rate_limit_buckets (shared store, so it holds
// across Worker/serverless instances). The table must exist in every app's DB.
import { lt, sql } from "drizzle-orm";
import { db } from "./db";
import { rateLimitBuckets } from "./schema";
import { hashToken } from "./core";

const DAY_MS = 24 * 60 * 60 * 1000;

// Counts one hit on each key; true if any key is now over `limit` in the window.
// Keys are hashed, so callers may pass raw emails/IPs (keep a scope prefix).
export async function isRateLimited(
  keys: string[],
  limit: number,
  windowMs: number,
) {
  const now = new Date();
  const windowStartedAt = new Date(now.getTime() - windowMs);

  // ponytail: sampled cleanup keeps it off the hot path; use a cron if the table grows.
  if (Math.random() < 0.01) {
    await db
      .delete(rateLimitBuckets)
      .where(lt(rateLimitBuckets.windowStartedAt, new Date(now.getTime() - DAY_MS)));
  }

  let limited = false;
  for (const key of keys) {
    const [bucket] = await db
      .insert(rateLimitBuckets)
      .values({ key: hashToken(key), count: 1, windowStartedAt: now })
      .onConflictDoUpdate({
        target: rateLimitBuckets.key,
        set: {
          count: sql`case when ${rateLimitBuckets.windowStartedAt} < ${windowStartedAt} then 1 else ${rateLimitBuckets.count} + 1 end`,
          windowStartedAt: sql`case when ${rateLimitBuckets.windowStartedAt} < ${windowStartedAt} then ${now} else ${rateLimitBuckets.windowStartedAt} end`,
        },
      })
      .returning({ count: rateLimitBuckets.count });
    if (bucket.count > limit) limited = true;
  }
  return limited;
}

// Best-effort client IP: cf-connecting-ip on Workers, x-forwarded-for on Vercel.
// Spoofable where the platform doesn't overwrite it, so never the only key.
export function clientIp(headers: { get(name: string): string | null }) {
  return (
    headers.get("cf-connecting-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null
  );
}
