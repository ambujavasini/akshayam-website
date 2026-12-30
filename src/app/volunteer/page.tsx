import Link from "next/link";
import { Users, Calendar, HeartHandshake } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function VolunteerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
          <Users className="w-3.5 h-3.5" />
          Family &amp; Youth Volunteering
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Volunteer at a Biweekly Packing Event
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          We welcome adults, families, and school-age youth in{" "}
          {SITE_CONFIG.location} to join our biweekly brown-bag lunch packing
          sessions. No prior experience needed—just a willingness to lend a
          hand.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
          <Calendar className="w-5 h-5 text-emerald-700" />
          <h2 className="font-bold text-slate-900">What Happens at a Session</h2>
          <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>Set up sanitary assembly stations (gloves provided)</li>
            <li>Prepare fresh peanut butter &amp; jelly sandwiches</li>
            <li>Pack brown paper lunch bags with fruit, snacks, and napkins</li>
            <li>Coordinate same-day delivery to local shelters &amp; churches</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="font-bold text-slate-900">Sign Up to Join</h2>
            <p className="text-sm text-slate-600">
              Reach out to receive our next packing date, time, and Cupertino
              location details.
            </p>
          </div>
          <div className="space-y-2.5">
            <a
              href={SITE_CONFIG.volunteerSignupUrl}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-800"
            >
              Email to Volunteer ({SITE_CONFIG.contactEmail})
            </a>
            <Link
              href="/donate"
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-200"
            >
              <HeartHandshake className="w-4 h-4 text-emerald-700" />
              Can&apos;t make it? Sponsor a lunch batch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
