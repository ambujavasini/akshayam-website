"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Camera, LogOut, ShieldCheck } from "lucide-react";

interface MemberUser {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
}

interface EventPhoto {
  id: number;
  caption: string | null;
  drive_date: string | null;
}

export default function MembersPage() {
  const router = useRouter();
  const [user, setUser] = useState<MemberUser | null>(null);
  const [photos, setPhotos] = useState<EventPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(async (d) => {
        if (!d.user) {
          router.replace("/login");
          return;
        }
        setUser(d.user);
        const pRes = await fetch("/api/photos").then((r) => r.json());
        setPhotos(pRes.photos || []);
        setLoading(false);
      });
  }, [router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/");
  }

  if (loading || !user) {
    return (
      <div className="py-16 text-center text-sm text-slate-500">
        Checking member access...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            Private Volunteer Gallery
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Past Sandwich Drives &amp; Community Photos
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Signed in as <strong>{user.name}</strong> ({user.email}) · Photos
            here are private to authorized Akshayam families.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Portal
            </Link>
          )}
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {photos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <p className="text-sm font-medium text-slate-700">
            No event photos uploaded yet.
          </p>
          {user.role === "admin" && (
            <p className="text-xs text-slate-500">
              Upload photos from the{" "}
              <Link href="/admin" className="text-emerald-700 underline">
                Admin Portal
              </Link>
              .
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <div className="aspect-[4/3] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/api/photos/${p.id}`}
                  alt={p.caption || "Akshayam event"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1">
                {p.drive_date && (
                  <div className="text-[11px] font-semibold text-emerald-700">
                    {p.drive_date}
                  </div>
                )}
                <p className="text-xs text-slate-700">
                  {p.caption || "Community Sandwich Drive"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
