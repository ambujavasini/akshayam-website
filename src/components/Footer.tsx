import Link from "next/link";
import { SITE_CONFIG } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div className="space-y-2">
          <div className="font-bold text-white text-base">
            {SITE_CONFIG.orgName}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            A registered 501(c)(3) tax-exempt nonprofit based in{" "}
            {SITE_CONFIG.location}, bringing families and youth together to
            serve unhoused and food-insecure neighbors.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-white">Quick Links</div>
          <div className="flex flex-col gap-1.5 text-xs">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/donate" className="hover:text-white">
              Donate via PayPal / Zelle
            </Link>
            <Link href="/volunteer" className="hover:text-white">
              Volunteer &amp; Packing Drives
            </Link>
            <Link href="/about" className="hover:text-white">
              About &amp; 501(c)(3) Transparency
            </Link>
          </div>
        </div>

        <div className="space-y-2 text-xs text-slate-400">
          <div className="font-semibold text-white text-sm">
            Tax &amp; Contact
          </div>
          <div>Federal EIN: {SITE_CONFIG.ein}</div>
          <div>Location: {SITE_CONFIG.location}</div>
          <div>Email: {SITE_CONFIG.contactEmail}</div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SITE_CONFIG.orgName}. All donations are
        tax-deductible to the extent allowed by law.
      </div>
    </footer>
  );
}
