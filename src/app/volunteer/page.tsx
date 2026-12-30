import Link from "next/link";
import { MessageCircle, Sandwich, HeartHandshake, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function VolunteerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
          <MessageCircle className="w-3.5 h-3.5" />
          Virtual Packing · WhatsApp Coordination
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Volunteer From Home in Our Biweekly Sandwich Drives
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          We run <strong>virtual packing events</strong> across{" "}
          {SITE_CONFIG.location}. Families and students sign up in our WhatsApp
          group, prepare sandwiches from their own kitchens, and coordinate
          drop-off to local shelters and churches.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
          <Sandwich className="w-5 h-5 text-emerald-700" />
          <h2 className="font-bold text-slate-900">How a Virtual Drive Works</h2>
          <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>Join our WhatsApp volunteer group below</li>
            <li>Reply to the biweekly sign-up message with your batch size</li>
            <li>Pack PB&amp;J sandwiches in Ziploc &amp; brown bags at home</li>
            <li>Drop off at our local collection point for shelter delivery</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="font-bold text-slate-900">
              Join the Volunteer WhatsApp Group
            </h2>
            <p className="text-sm text-slate-600">
              All event dates, sandwich counts, and drop-off instructions are
              shared in our WhatsApp group.
            </p>
          </div>
          <div className="space-y-2.5">
            <a
              href={SITE_CONFIG.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Join WhatsApp Volunteer Group
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE_CONFIG.volunteerSignupUrl}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-200"
            >
              Or Email Us ({SITE_CONFIG.contactEmail})
            </a>
            <Link
              href="/donate"
              className="w-full py-2.5 px-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-sm font-medium flex items-center justify-center gap-2 hover:bg-emerald-100"
            >
              <HeartHandshake className="w-4 h-4" />
              Sponsor Sandwich Supplies Instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
