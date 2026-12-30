import { NextRequest, NextResponse } from "next/server";
import { requireSiteAuth } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const admin = createSupabaseAdmin();
  const { data, error } = await admin
    .from("sandwich_drives")
    .select("*")
    .order("drive_date", { ascending: false })
    .order("id", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ drives: data || [] });
}

export async function POST(req: NextRequest) {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const count = Number(body.sandwiches_count);
  const partner = String(body.partner_shelter || "").trim();
  const driveDate = String(body.drive_date || "").trim();

  if (!driveDate || !partner || !count || count <= 0) {
    return NextResponse.json(
      { error: "Date, sandwich count (>0), and shelter partner are required." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdmin();
  const { data, error } = await admin
    .from("sandwich_drives")
    .insert({
      drive_date: driveDate,
      sandwiches_count: count,
      partner_shelter: partner,
      notes: body.notes ? String(body.notes) : null,
      is_public: body.is_public !== false,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ drive: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "Drive id required" }, { status: 400 });
  }

  const admin = createSupabaseAdmin();
  await admin.from("sandwich_drives").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
