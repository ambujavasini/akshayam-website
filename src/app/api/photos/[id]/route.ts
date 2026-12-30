import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireSiteAuth } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase/server";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireSiteAuth();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  const admin = createSupabaseAdmin();
  const { data: photo } = await admin
    .from("event_photos")
    .select("storage_path")
    .eq("id", Number(id))
    .maybeSingle();

  if (!photo?.storage_path) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { data, error } = await admin.storage
    .from("event-photos")
    .download(photo.storage_path);

  if (error || !data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ext = path.extname(photo.storage_path).toLowerCase();
  const mime =
    ext === ".png"
      ? "image/png"
      : ext === ".webp"
      ? "image/webp"
      : "image/jpeg";

  return new NextResponse(await data.arrayBuffer(), {
    headers: {
      "Content-Type": mime,
      "Cache-Control": "private, max-age=3600",
    },
  });
}
