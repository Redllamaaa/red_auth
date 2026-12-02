// require-role.ts: page guard (redirects to /login, 403 on wrong role)
import type { Session } from "next-auth";
import { forbidden, redirect } from "next/navigation";
import { auth } from "./next";
import type { UserRole } from "./types";

export async function requireRole(
  check: (role: UserRole) => boolean,
): Promise<Session> {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if (!check(session.user.role)) forbidden();

  return session;
}
