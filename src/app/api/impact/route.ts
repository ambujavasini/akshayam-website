import { NextResponse } from "next/server";
import { createSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      configured: false,
      totalSandwiches: 0,
      totalDrives: 0,
      recentDrives: [],
    });
  }

  try {
    const admin = createSupabaseAdmin();
    const { data, error } = await admin
      .from("sandwich_drives")
      .select("id, drive_date, sandwiches_count, partner_shelter")
      .eq("is_public", true)
      .order("drive_date", { ascending: false });

    if (error) throw error;
    const drives = data || [];
    const totalSandwiches = drives.reduce(
      (s, d) => s + (Number(d.sandwiches_count) || 0),
      0
    );

    return NextResponse.json({
      configured: true,
      totalSandwiches,
      totalDrives: drives.length,
      recentDrives: drives.slice(0, 6),
    });
  } catch {
    return NextResponse.json({
      configured: true,
      totalSandwiches: 0,
      totalDrives: 0,
      recentDrives: [],
    });
  }
}
