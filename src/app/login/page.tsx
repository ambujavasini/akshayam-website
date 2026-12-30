"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Lock, AlertTriangle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function LoginPage() {
  const router = useRouter();
  const [configured, setConfigured] = useState(true);
  const [unauthorizedEmail, setUnauthorizedEmail] = useState<string | null>(
    null
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        setConfigured(Boolean(d.configured));
        if (d.user) {
          router.replace(d.user.role === "admin" ? "/admin" : "/members");
        } else if (d.unauthorizedEmail) {
          setUnauthorizedEmail(d.unauthorizedEmail);
        }
      });
  }, [router]);

  async function handleGoogleLogin() {
    setError("");
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authErr } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (authErr) setError(authErr.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleSwitchAccount() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUnauthorizedEmail(null);
    await handleGoogleLogin();
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 shadow-sm">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            {SITE_CONFIG.shortName} Member &amp; Admin Portal
          </h1>
          <p className="text-xs text-slate-500">
            Sign in with your authorized Google account to view private event
            photos or manage sandwich drive counts.
          </p>
        </div>

        {!configured && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
            <div className="font-semibold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              Supabase Setup Needed
            </div>
            <p>
              Add Supabase env vars in <code>.env.local</code> / Vercel and run{" "}
              <code>supabase/schema.sql</code> to enable member &amp; admin
              login.
            </p>
          </div>
        )}

        {unauthorizedEmail && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-2">
            <div>
              <strong>{unauthorizedEmail}</strong> is not on the Akshayam
              member allowlist yet. Ask an organizer to add your Gmail in the
              Admin portal.
            </div>
            <button
              onClick={handleSwitchAccount}
              className="underline font-medium"
            >
              Sign out &amp; try another Google account
            </button>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {error}
          </div>
        )}

        <button
          onClick={handleGoogleLogin}
          disabled={loading || !configured}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? "Redirecting to Google..." : "Sign in with Google"}
        </button>
      </div>
    </div>
  );
}
