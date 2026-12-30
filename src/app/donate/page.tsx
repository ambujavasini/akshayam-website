"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { HeartHandshake, ExternalLink, Building2, Check } from "lucide-react";

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(50);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const amt = Number(params.get("amount"));
    if (amt > 0) setSelectedAmount(amt);
  }, []);

  const paypalHref = `${SITE_CONFIG.paypalDonateUrl}&amount=${selectedAmount}&currency_code=USD`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
          <HeartHandshake className="w-3.5 h-3.5" />
          501(c)(3) Tax-Deductible Donation
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Support {SITE_CONFIG.orgName}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Your contribution directly purchases bread, peanut butter, jam,
          fresh fruit, and packing supplies for our biweekly shelter lunch
          drives.
        </p>
      </div>

      {/* PayPal Donation Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">
            1. Choose an Impact Level
          </h2>
          <p className="text-xs text-slate-500">
            Select a suggested amount below, or enter any custom amount on
            PayPal.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SITE_CONFIG.impactTiers.map((tier) => {
            const active = selectedAmount === tier.amount;
            return (
              <button
                key={tier.amount}
                type="button"
                onClick={() => setSelectedAmount(tier.amount)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  active
                    ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/20"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-slate-900">
                    ${tier.amount}
                  </span>
                  {active && <Check className="w-4 h-4 text-emerald-700" />}
                </div>
                <div className="text-xs font-medium text-slate-700 mt-1">
                  {tier.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          Selected impact:{" "}
          <strong className="text-slate-900">
            ${selectedAmount} —{" "}
            {
              SITE_CONFIG.impactTiers.find((t) => t.amount === selectedAmount)
                ?.description
            }
          </strong>
        </div>

        <a
          href={paypalHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 rounded-xl bg-[#0070ba] hover:bg-[#005ea6] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors shadow-sm"
        >
          Donate ${selectedAmount} securely via PayPal
          <ExternalLink className="w-4 h-4" />
        </a>

        <p className="text-center text-xs text-slate-500">
          PayPal accepts credit/debit cards and PayPal balances (recipient:{" "}
          <strong>{SITE_CONFIG.paypalEmail}</strong>). You will receive an email
          receipt immediately.
        </p>
      </div>

      {/* Fee-Free & Employer Matching Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
          <h3 className="font-bold text-slate-900">
            Give Fee-Free by Check or Direct Transfer
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Want 100% of your gift to go toward supplies with zero card
            processing fees?
          </p>
          <div className="pt-2 space-y-1.5 text-xs text-slate-700">
            {SITE_CONFIG.zelleHandle && (
              <div>
                <strong>Zelle:</strong> {SITE_CONFIG.zelleHandle}
              </div>
            )}
            <div>
              <strong>Check payable to:</strong> {SITE_CONFIG.orgName}
            </div>
            <div>
              <strong>Mail / Drop-off:</strong> {SITE_CONFIG.mailingAddress}
            </div>
            <div>
              <strong>Questions / Drop-off coordination:</strong>{" "}
              {SITE_CONFIG.contactEmail}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
          <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-emerald-700" />
            Employer Matching (Benevity / YourCause)
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Many Bay Area employers match donations and volunteer hours 1:1.
            Look up <strong>{SITE_CONFIG.orgName}</strong> in your company&apos;s
            giving portal using our Federal EIN:
          </p>
          <div className="pt-2 text-sm font-mono font-semibold text-emerald-800">
            EIN: {SITE_CONFIG.ein}
          </div>
        </div>
      </div>
    </div>
  );
}
