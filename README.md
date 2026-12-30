# Akshayam Community Initiatives — Public Website

Modern, mobile-friendly Next.js website for **Akshayam Community Initiatives** (`www.akshayam.org`).

## Quick Customization
Edit `src/lib/siteConfig.ts` to update:
- `paypalDonateUrl`: Your PayPal Donate link (or `paypal.me` link)
- `ein`: Your 501(c)(3) Federal EIN
- `contactEmail` / `volunteerSignupUrl`: Your contact email or Google Form / SignUpGenius link
- `zelleHandle`: Your Zelle email/phone for fee-free giving

## Run Locally
```bash
npm run dev
```
Open `http://localhost:3000`.

## Host on Vercel + Custom Domain (`www.akshayam.org`)
1. Push this folder to a GitHub repo (e.g., `akshayam-website`).
2. Import it in [vercel.com](https://vercel.com) and click **Deploy**.
3. In Vercel **Project Settings → Domains**, add `www.akshayam.org` and `akshayam.org` and update the DNS records at your domain registrar as shown by Vercel (free SSL/HTTPS is automatic).
