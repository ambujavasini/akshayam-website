import Link from "next/link";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900">
          About {SITE_CONFIG.orgName}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          {SITE_CONFIG.orgName} is a grassroots, volunteer-run 501(c)(3)
          nonprofit organization based in {SITE_CONFIG.location}. Our goal is to
          connect local families and young people with meaningful, recurring
          opportunities to care for unhoused and food-insecure neighbors.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          501(c)(3) Status &amp; Transparency
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
          <div className="p-4 rounded-xl bg-slate-50">
            <div className="text-xs text-slate-500">Legal Name</div>
            <div className="font-semibold">{SITE_CONFIG.orgName}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50">
            <div className="text-xs text-slate-500">Tax Status</div>
            <div className="font-semibold">
              US 501(c)(3) Public Charity (EIN: {SITE_CONFIG.ein})
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50">
            <div className="text-xs text-slate-500">Community Base</div>
            <div className="font-semibold">{SITE_CONFIG.location}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50">
            <div className="text-xs text-slate-500">Contact</div>
            <div className="font-semibold">{SITE_CONFIG.contactEmail}</div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href="/donate"
          className="px-5 py-2.5 rounded-full bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
        >
          Make a Donation
        </Link>
        <Link
          href="/volunteer"
          className="px-5 py-2.5 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50"
        >
          Volunteer With Us
        </Link>
      </div>
    </div>
  );
}
