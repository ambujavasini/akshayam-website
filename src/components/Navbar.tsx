"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartHandshake, Menu, X } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/siteConfig";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/about", label: "About" },
  { href: "/donate", label: "Donate" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-amber-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-lg">
            A
          </div>
          <div>
            <div className="font-bold text-slate-900 leading-tight text-sm sm:text-base">
              {SITE_CONFIG.orgName}
            </div>
            <div className="text-[11px] text-slate-500">
              501(c)(3) Nonprofit · {SITE_CONFIG.location}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {LINKS.filter((l) => l.href !== "/donate").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-emerald-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/donate"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
          >
            <HeartHandshake className="w-4 h-4" />
            Donate
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-amber-100 bg-white px-4 py-3 space-y-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-emerald-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
