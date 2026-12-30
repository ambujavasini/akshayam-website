"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sandwich,
  Trash2,
  Upload,
  Users,
  Plus,
  Camera,
  LogOut,
} from "lucide-react";

interface Drive {
  id: number;
  drive_date: string;
  sandwiches_count: number;
  partner_shelter: string;
  notes: string | null;
  is_public: boolean;
}

interface Member {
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

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [drives, setDrives] = useState<Drive[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [photos, setPhotos] = useState<EventPhoto[]>([]);
  const [msg, setMsg] = useState("");

  // Drive form
  const [driveDate, setDriveDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [sandwichesCount, setSandwichesCount] = useState("100");
  const [partnerShelter, setPartnerShelter] = useState("");
  const [notes, setNotes] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  // Member form
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberRole, setMemberRole] = useState<"member" | "admin">("member");

  // Photo form
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoDate, setPhotoDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  async function loadAll() {
    const [dRes, mRes, pRes] = await Promise.all([
      fetch("/api/drives").then((r) => r.json()),
      fetch("/api/members").then((r) => r.json()),
      fetch("/api/photos").then((r) => r.json()),
    ]);
    setDrives(dRes.drives || []);
    setMembers(mRes.members || []);
    setPhotos(pRes.photos || []);
  }

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(async (d) => {
        if (!d.user) {
          router.replace("/login");
          return;
        }
        if (d.user.role !== "admin") {
          router.replace("/members");
          return;
        }
        await loadAll();
        setLoading(false);
      });
  }, [router]);

  async function handleAddDrive(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/drives", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        drive_date: driveDate,
        sandwiches_count: Number(sandwichesCount),
        partner_shelter: partnerShelter,
        notes,
        is_public: isPublic,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || "Could not log drive");
      return;
    }
    setPartnerShelter("");
    setNotes("");
    setMsg("Sandwich drive logged!");
    await loadAll();
  }

  async function handleDeleteDrive(id: number) {
    await fetch(`/api/drives?id=${id}`, { method: "DELETE" });
    await loadAll();
  }

  async function handleAddMember(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: memberName,
        email: memberEmail,
        role: memberRole,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || "Could not add member");
      return;
    }
    setMemberName("");
    setMemberEmail("");
    setMsg("Added to Google Sign-In allowlist.");
    await loadAll();
  }

  async function handleDeleteMember(id: number) {
    const res = await fetch(`/api/members?id=${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) setMsg(data.error || "Could not remove member");
    await loadAll();
  }

  async function handleUploadPhoto(file: File) {
    setUploadingPhoto(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("caption", photoCaption);
    formData.append("drive_date", photoDate);

    try {
      const res = await fetch("/api/photos", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Photo upload failed");
      } else {
        setPhotoCaption("");
        setMsg("Photo uploaded to private Member Gallery!");
        await loadAll();
      }
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleDeletePhoto(id: number) {
    await fetch(`/api/photos?id=${id}`, { method: "DELETE" });
    await loadAll();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/");
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-slate-500">
        Loading Admin Portal...
      </div>
    );
  }

  const totalSandwiches = drives.reduce(
    (s, d) => s + (Number(d.sandwiches_count) || 0),
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Akshayam Admin Portal
          </h1>
          <p className="text-xs text-slate-500">
            Track sandwich drives, manage the private Member Gallery, and
            control Google Sign-In access.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/members"
            className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Member Gallery
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-slate-100 text-xs font-medium text-slate-700 hover:bg-slate-200"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {msg && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          {msg}
        </div>
      )}

      {/* Sandwich Drives Tracker */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Sandwich className="w-5 h-5 text-emerald-700" />
            Sandwich Drives Log ({drives.length} drives ·{" "}
            {totalSandwiches.toLocaleString()} total sandwiches)
          </h2>
        </div>

        <form
          onSubmit={handleAddDrive}
          className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-center"
        >
          <input
            type="date"
            required
            value={driveDate}
            onChange={(e) => setDriveDate(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
          />
          <input
            type="number"
            min="1"
            required
            placeholder="Sandwiches"
            value={sandwichesCount}
            onChange={(e) => setSandwichesCount(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Partner Shelter / Church"
            value={partnerShelter}
            onChange={(e) => setPartnerShelter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
          />
          <label className="inline-flex items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
            />
            Show on public homepage
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
          >
            <Plus className="w-4 h-4" /> Log Drive
          </button>
        </form>

        <div className="divide-y divide-slate-100 text-sm">
          {drives.map((d) => (
            <div
              key={d.id}
              className="py-2.5 flex items-center justify-between gap-3"
            >
              <div>
                <span className="font-semibold text-slate-900">
                  {d.drive_date}
                </span>{" "}
                — {d.sandwiches_count} sandwiches →{" "}
                <span className="text-slate-700">{d.partner_shelter}</span>
                <span
                  className={`ml-2 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    d.is_public
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {d.is_public ? "Public" : "Private"}
                </span>
              </div>
              <button
                onClick={() => handleDeleteDrive(d.id)}
                className="text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Private Member Photos + Allowlist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Camera className="w-5 h-5 text-emerald-700" />
            Private Member Gallery Photos ({photos.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="date"
              value={photoDate}
              onChange={(e) => setPhotoDate(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder="Caption (optional)"
              value={photoCaption}
              onChange={(e) => setPhotoCaption(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer hover:bg-slate-800">
            <Upload className="w-4 h-4" />
            {uploadingPhoto ? "Uploading..." : "Upload Event Photo"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleUploadPhoto(f);
              }}
            />
          </label>
          <div className="space-y-2 pt-2">
            {photos.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50"
              >
                <span>
                  {p.drive_date || "Event"} — {p.caption || "Photo"}
                </span>
                <button
                  onClick={() => handleDeletePhoto(p.id)}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-700" />
            Member &amp; Admin Allowlist
          </h2>
          <div className="space-y-2">
            {members.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-slate-50"
              >
                <div>
                  <span className="font-semibold text-slate-900">{m.name}</span>{" "}
                  <span className="text-slate-500">({m.email})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium capitalize">
                    {m.role}
                  </span>
                  <button
                    onClick={() => handleDeleteMember(m.id)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={handleAddMember}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100"
          >
            <input
              type="text"
              required
              placeholder="Name"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Gmail Address"
              value={memberEmail}
              onChange={(e) => setMemberEmail(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm"
            />
            <select
              value={memberRole}
              onChange={(e) =>
                setMemberRole(e.target.value as "member" | "admin")
              }
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm"
            >
              <option value="member">Member (View Gallery)</option>
              <option value="admin">Admin (Log Drives &amp; Manage)</option>
            </select>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold"
            >
              Allow Email
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
