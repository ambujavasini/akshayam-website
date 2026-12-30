import Link from "next/link";
import {
  HeartHandshake,
  Users,
  ShoppingBag,
  Truck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-amber-50/80 to-white border-b border-amber-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              501(c)(3) Nonprofit · {SITE_CONFIG.location}
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Neighbors Helping Neighbors, One Lunch Bag at a Time.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {SITE_CONFIG.orgName} brings together Bay Area families, adults,
              and children every two weeks to pack fresh brown-bag lunches and
              deliver them directly to local shelters and churches serving
              unhoused neighbors.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors shadow-sm"
              >
                <HeartHandshake className="w-4 h-4" />
                Donate Now
              </Link>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-800 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                <Users className="w-4 h-4 text-emerald-700" />
                Join a Packing Event
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-amber-200 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                100% Community Powered
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">
                      Biweekly Lunch Packing
                    </div>
                    <div className="text-xs text-slate-500">
                      Families and youth assemble sandwiches, fruit, and snacks
                      in Cupertino.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">
                      Direct Shelter Delivery
                    </div>
                    <div className="text-xs text-slate-500">
                      Delivered the same day to trusted local shelters and
                      church pantries.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">
                      Tax-Deductible Giving
                    </div>
                    <div className="text-xs text-slate-500">
                      Registered US 501(c)(3) — every dollar goes directly to
                      food and supplies.
                    </div>
                  </div>
                </div>
              </div>
              <Link
                href="/donate"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-semibold hover:bg-amber-100 transition-colors"
              >
                Sponsor a Lunch Drive <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            How Our Biweekly Drives Work
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Simple, hands-on community service designed so both adults and kids
            can make an immediate difference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">1. Gather Fresh Supplies</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Donations fund bulk groceries—whole wheat bread, peanut butter,
              jam, fresh fruit, snacks, and food-safe packaging.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">2. Pack Together</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every two weeks, Cupertino families and student volunteers gather
              to make sandwiches and assemble brown-bag lunches.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">3. Deliver to Shelters</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Volunteers deliver the packed lunches directly to partner shelters
              and churches serving unhoused neighbors across the South Bay.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Tiers Preview */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Your Gift Goes Straight to Food &amp; Supplies
              </h2>
              <p className="text-sm text-slate-600">
                Give online securely via PayPal, or fee-free via Zelle, Check,
                or Employer Matching.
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
                className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-400 transition-colors flex flex-col justify-between gap-4"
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
    </div>
  );
}
