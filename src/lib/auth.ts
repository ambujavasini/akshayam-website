import { NextResponse } from "next/server";
import {
  createSupabaseAdmin,
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "./supabase/server";

export type SiteRole = "admin" | "member";

export interface SiteUser {
  id: number;
  name: string;
  email: string;
  role: SiteRole;
}

export interface SiteAuthState {
  configured: boolean;
  user: SiteUser | null;
  unauthorizedEmail: string | null;
}

export async function getSiteAuthState(): Promise<SiteAuthState> {
  if (!isSupabaseConfigured()) {
    return { configured: false, user: null, unauthorizedEmail: null };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser || !authUser.email) {
    return { configured: true, user: null, unauthorizedEmail: null };
  }

  const email = authUser.email.toLowerCase();
  const googleName =
    (authUser.user_metadata?.full_name as string | undefined) ||
    (authUser.user_metadata?.name as string | undefined) ||
    email.split("@")[0];

  const admin = createSupabaseAdmin();
  const { count } = await admin
    .from("site_members")
    .select("*", { count: "exact", head: true });

  // First Google user to sign in automatically becomes the site Admin
  if ((count ?? 0) === 0) {
    const { data: created } = await admin
      .from("site_members")
      .insert({ name: googleName, email, role: "admin" })
      .select("id, name, email, role")
      .single();

    if (created) {
      return {
        configured: true,
        user: {
          id: Number(created.id),
          name: created.name,
          email: created.email,
          role: "admin",
        },
        unauthorizedEmail: null,
      };
    }
  }

  const { data: member } = await admin
    .from("site_members")
    .select("id, name, email, role")
    .eq("email", email)
    .maybeSingle();

  if (!member) {
    return { configured: true, user: null, unauthorizedEmail: email };
  }

  return {
    configured: true,
    user: {
      id: Number(member.id),
      name: member.name,
      email: member.email,
      role: member.role as SiteRole,
    },
    unauthorizedEmail: null,
  };
}

export async function requireSiteAuth(
  requiredRole?: SiteRole
): Promise<{ user: SiteUser } | { error: NextResponse }> {
  const state = await getSiteAuthState();
  if (!state.configured) {
    return {
      error: NextResponse.json(
        { error: "Supabase not configured" },
        { status: 503 }
      ),
    };
  }
  if (!state.user) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (requiredRole === "admin" && state.user.role !== "admin") {
    return {
      error: NextResponse.json(
        { error: "Forbidden: Admin role required" },
        { status: 403 }
      ),
    };
  }
  return { user: state.user };
}
