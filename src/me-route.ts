import { NextResponse } from "next/server";
import { auth } from "./next";

export async function GET() {
  return NextResponse.json({ user: (await auth())?.user ?? null });
}
