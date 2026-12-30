import crypto from "node:crypto";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireSiteAuth } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireSiteAuth();
  if ("error" in auth) return auth.error;

  const admin = createSupabaseAdmin();
  const { data, error } = await admin
    .from("event_photos")
    .select("*")
    .order("drive_date", { ascending: false })
    .order("id", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ photos: data || [] });
}

export async function POST(req: NextRequest) {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const formData = await req.formData();
  const file = formData.get("file");
  const caption = String(formData.get("caption") || "").trim();
  const driveDate = String(formData.get("drive_date") || "").trim();

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No photo file uploaded." }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name) || ".jpg";
  const filename = `photo-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;

  const admin = createSupabaseAdmin();
  const { error: uploadErr } = await admin.storage
    .from("event-photos")
    .upload(filename, buffer, {
      contentType: file.type || "image/jpeg",
      upsert: false,
    });

  if (uploadErr) {
    return NextResponse.json({ error: uploadErr.message }, { status: 500 });
  }

  const { data, error } = await admin
    .from("event_photos")
    .insert({
      storage_path: filename,
      caption: caption || null,
      drive_date: driveDate || null,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ photo: data });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireSiteAuth("admin");
  if ("error" in auth) return auth.error;

  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "Photo id required" }, { status: 400 });
  }

  const admin = createSupabaseAdmin();
  const { data: photo } = await admin
    .from("event_photos")
    .select("storage_path")
    .eq("id", id)
    .maybeSingle();

  if (photo?.storage_path) {
    await admin.storage.from("event-photos").remove([photo.storage_path]);
  }
  await admin.from("event_photos").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
