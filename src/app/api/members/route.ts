import { NextRequest, NextResponse } from "next/server";
import { requireSiteAuth } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const admin = createSupabaseAdmin();
  const { data, error } = await admin
    .from("site_members")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ members: data || [] });
}

export async function POST(req: NextRequest) {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const role = body.role === "admin" ? "admin" : "member";

  if (!name || !email || !email.includes("@")) {
    return NextResponse.json(
      { error: "Valid name and Gmail/email address are required." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdmin();
  const { data, error } = await admin
    .from("site_members")
    .insert({ name, email, role })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: "That email is already on the allowlist." },
      { status: 409 }
    );
  }
  return NextResponse.json({ member: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id || id === auth.user.id) {
    return NextResponse.json(
      { error: "Cannot remove your own active admin account." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdmin();
  await admin.from("site_members").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
