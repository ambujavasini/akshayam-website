import { NextResponse } from "next/server";
import { getSiteAuthState } from "@/lib/auth";

export async function GET() {
  const state = await getSiteAuthState();
  return NextResponse.json(state);
}
