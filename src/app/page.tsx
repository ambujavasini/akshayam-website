"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  HeartHandshake,
  MessageCircle,
  Sandwich,
  Truck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Lock,
  Compass,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface PublicDrive {
  id: number;
  drive_date: string;
  sandwiches_count: number;
  partner_shelter: string;
}

export default function HomePage() {
  const [impact, setImpact] = useState<{
    totalSandwiches: number;
    totalDrives: number;
    recentDrives: PublicDrive[];
  }>({
    totalSandwiches: 0,
    totalDrives: 0,
    recentDrives: [],
  });

  useEffect(() => {
    fetch("/api/impact")
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.totalSandwiches === "number") {
          setImpact({
            totalSandwiches: d.totalSandwiches,
            totalDrives: d.totalDrives || 0,
            recentDrives: d.recentDrives || [],
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-700 text-emerald-100 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              501(c)(3) Nonprofit · {SITE_CONFIG.location}
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Fresh Sandwiches, Packed by Families, Delivered with Care.
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl">
              {SITE_CONFIG.orgName} brings together Bay Area families and youth
              through <strong>virtual biweekly sandwich drives</strong>.
              Volunteers sign up on WhatsApp, pack sandwiches from home, and
              deliver them to local shelters and churches.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300 transition-colors shadow-sm"
              >
                <HeartHandshake className="w-4 h-4" />
                Donate via PayPal
              </Link>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                Join WhatsApp Volunteers
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                How Our Virtual Drives Work
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm">
                      Sign Up in WhatsApp
                    </div>
                    <div className="text-xs text-slate-500">
                      Claim a sandwich batch for the upcoming biweekly weekend.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm">
                      Pack From Your Kitchen
                    </div>
                    <div className="text-xs text-slate-500">
                      Families and kids assemble fresh PB&amp;J sandwiches in
                      Ziploc &amp; brown bags at home.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm">
                      Drop Off to Local Shelters
                    </div>
                    <div className="text-xs text-slate-500">
                      Delivered together to trusted South Bay shelters and
                      churches serving unhoused neighbors.
                    </div>
                  </div>
                </div>
              </div>
              <Link
                href="/donate"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold hover:bg-emerald-100 transition-colors"
              >
                Sponsor Sandwich Supplies <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Impact Strip */}
      <section className="bg-amber-50 border-b border-amber-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-extrabold text-emerald-800">
              {impact.totalSandwiches > 0
                ? impact.totalSandwiches.toLocaleString()
                : "Biweekly"}
            </div>
            <div className="text-xs text-slate-600">
              {impact.totalSandwiches > 0
                ? `Sandwiches Delivered (${impact.totalDrives} Drives)`
                : "Virtual Sandwich Packing Drives"}
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-emerald-800">
              100% Volunteer
            </div>
            <div className="text-xs text-slate-600">
              Zero Paid Staff · Donations Buy Supplies
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-emerald-800">
              501(c)(3)
            </div>
            <div className="text-xs text-slate-600">
              Registered California Nonprofit
            </div>
          </div>
        </div>
      </section>

      {/* Recent Public Drives (if logged) */}
      {impact.recentDrives.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Recent Sandwich Deliveries
              </h2>
              <span className="text-xs text-slate-500">
                Verified Community Log
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {impact.recentDrives.map((d) => (
                <div
                  key={d.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-emerald-700">
                      {d.drive_date}
                    </div>
                    <div className="text-sm font-medium text-slate-900">
                      {d.partner_shelter}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-slate-900">
                      {d.sandwiches_count}
                    </div>
                    <div className="text-[11px] text-slate-500">sandwiches</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Core Program */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Simple, Hands-On Service From Home
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Virtual coordination lets busy families and students participate
            meaningfully every two weeks without needing a large venue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">
              1. Coordinate on WhatsApp
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We post each biweekly drive in our volunteer WhatsApp group.
              Families sign up for how many sandwiches they can pack.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Sandwich className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">
              2. Pack Fresh Sandwiches
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kids and parents prepare fresh sandwiches using whole wheat
              bread, peanut butter, jam, and food-safe Ziploc bags.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">
              3. Deliver to Shelters
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Packed lunches are collected and delivered straight to South Bay
              shelters and churches serving unhoused neighbors.
            </p>
          </div>
        </div>
      </section>

      {/* Member Gallery Callout (Privacy-first) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Lock className="w-3.5 h-3.5" />
              Family Privacy First
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Volunteer Member Gallery &amp; Organizer Portal
            </h3>
            <p className="text-xs text-slate-600">
              Event photos featuring volunteer families are kept private behind
              Google Sign-In for our community members.
            </p>
          </div>
          <Link
            href="/members"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 whitespace-nowrap"
          >
            <Lock className="w-4 h-4" />
            Member / Admin Sign In
          </Link>
        </div>
      </section>

      {/* Donate Tiers */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Sponsor Sandwich Supplies
              </h2>
              <p className="text-sm text-slate-600">
                Give securely via PayPal, or fee-free via Zelle, Check, or
                Employer Matching.
              </p>
            </div>
            <Link
              href="/donate"
              className="text-sm font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              Go to Donate Page <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SITE_CONFIG.impactTiers.map((tier) => (
              <Link
                key={tier.amount}
                href={`/donate?amount=${tier.amount}`}
                className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-500 transition-colors flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-1.5">
                  <div className="text-2xl font-extrabold text-emerald-700">
                    ${tier.amount}
                  </div>
                  <div className="font-semibold text-slate-900 text-sm">
                    {tier.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tier.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-emerald-700">
                  Donate ${tier.amount} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Looking Ahead */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            Growing With Our Community
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            Where We&apos;re Expanding Next
          </h2>
          <p className="text-sm text-slate-600">
            Today we focus on biweekly sandwich drives. As our volunteer base
            and support grow, we&apos;re excited to add:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SITE_CONFIG.futureInitiatives.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm">
                  {item.title}
                </h3>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
