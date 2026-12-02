// require-role.ts: page guard (redirects to /login, 403 on wrong role)
import type { Session } from "next-auth";
import { forbidden, redirect } from "next/navigation";
import { auth } from "./next";
import type { UserRole } from "./types";

export async function requireRole(
  check: (role: UserRole) => boolean,
): Promise<Session> {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  // At this point session is guaranteed non-null — redirect() above
  // throws and never returns if session was missing. The `as Session`
  // is just to satisfy TS, since it doesn't always narrow through
  // the optional-chained check.
  const verifiedSession = session as Session;

  if (!check(verifiedSession.user.role)) {
    forbidden();
  }

  return verifiedSession;
}
