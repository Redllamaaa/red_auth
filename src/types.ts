import "next-auth";
import "next-auth/jwt";

export type UserRole = "admin" | "editor" | "viewer";

export type PublicUser = {
  id: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
};

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      role: UserRole;
      avatarUrl: string;
    };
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
  }
}
