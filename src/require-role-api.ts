// require-role-api.ts: route-handler guard (401/403 JSON)
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import type { Session } from "next-auth";
import { auth } from "./next";
import { isCrossSiteRequest } from "./core";
import type { UserRole } from "./types";

type RequireRoleApiResult =
  | { session: Session; response: null }
  | { session: null; response: NextResponse };

export async function requireRoleApi(
  check: (role: UserRole) => boolean,
): Promise<RequireRoleApiResult> {
  if (isCrossSiteRequest(await headers())) {
    return {
      session: null,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  const session = await auth();

  if (!session?.user) {
    return {
      session: null,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  if (!check(session.user.role)) {
    return {
      session: null,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return { session, response: null };
}
