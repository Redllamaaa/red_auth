import "next-auth";
import "next-auth/jwt";

export type UserRole = "admin" | "editor" | "viewer";

export type LandingApp = "home" | "watchlist" | "dashboard";

export type PublicUser = {
  id: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  displayName: string | null;
  landingApp: LandingApp | null;
};

declare module "next-auth" {
  interface Session {
    user: PublicUser;
  }

  interface User {
    role: UserRole;
    sessionVersion: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    sessionVersion?: number;
    displayName?: string | null;
    landingApp?: LandingApp | null;
  }
}
