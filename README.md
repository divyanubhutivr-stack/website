# Divyanubhuti — Website (Next.js)

Production codebase for **www.divyanubhuti.tech**, built from the *Complete Website Redesign & Development Blueprint* (PRD) and the company decks.

- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · lucide-react icons
- **Fonts:** Poppins (headings, matches the logo) + Inter (body), self-hosted via `@fontsource`. No Google Fonts calls.
- **Pages:** 8 static pages, plus one API route for all forms.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in inboxes / keys (optional for local dev)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploy to Vercel (recommended) or any Node host. Add the variables from `.env.example` in the host's dashboard.

## Sitemap → files

| PRD page | Route | File |
|---|---|---|
| 1. Home | `/` | `src/app/page.tsx` |
| 2. Products & Experiences + Centre Locator | `/experiences` | `src/app/experiences/page.tsx` |
| 3. B2B & Franchise (tiers, kit, ROI, JV, tenders, location partners) | `/franchise` | `src/app/franchise/page.tsx` |
| 4. Sector-wise solutions | `/sectors` | `src/app/sectors/page.tsx` |
| 5. Guidelines & SOPs | `/guidelines` | `src/app/guidelines/page.tsx` |
| 6. Technical Service Center (Meta VR Care) | `/service-center` | `src/app/service-center/page.tsx` |
| 7. Careers | `/careers` | `src/app/careers/page.tsx` |
| 8. Contact | `/contact` | `src/app/contact/page.tsx` |

Deep links that work: `/experiences?state=Gujarat#locator`, `/franchise#apply-jv` (also `#apply-franchise`, `#apply-tender`, `#apply-location`).

## Editing content (CMS stand-in)

All copy and data live in `src/content/` and are typed:

| File | What it holds |
|---|---|
| `site.ts` | Phone, email, address, map embed, social links, hero video, stats, nav, **live alerts** (notification bell + top bar) |
| `centers.ts` | All 32 centres: name, city, state, coordinates, address, hours, phone, now-screening |
| `catalog.ts` | Shows, product pillars, franchise tiers, kit, JV/tender/location models, 8 sectors, client logos, testimonials, ROI defaults |

**Placeholders:** any value left as `null` (or an empty testimonial list) shows on the site as an orange dashed **[placeholder]** tag. Nothing unconfirmed is presented as real. Search the live site for orange tags before launch.

To publish a new show alert, add an object to the top of `alerts` in `site.ts`. Visitors see the bar and a badge on the bell until they open it (stored per browser).

Going to a headless CMS later (Sanity, Strapi, Payload) means swapping these imports for fetches. The shapes are already defined as TS types.

## Lead routing

Every form posts to `POST /api/leads` (`src/app/api/leads/route.ts`) with a hidden `category`:

| category | Team | Env var for inbox | ID prefix |
|---|---|---|---|
| `franchise` | Franchise Sales | `LEADS_EMAIL_FRANCHISE` | FR |
| `tender` | Enterprise Projects | `LEADS_EMAIL_ENTERPRISE` | PT |
| `jv` | Strategic JV Desk (enforces 5+ locations) | `LEADS_EMAIL_JV` | JV |
| `location` | Expansion & Real Estate | `LEADS_EMAIL_EXPANSION` | LP |
| `sector` | Enterprise BD (sector pre-tagged) | `LEADS_EMAIL_BD` | SC |
| `custom_film` | Content Studio | `LEADS_EMAIL_BD` | CF |
| `service` | Technical Service Center (Service Request ID) | `LEADS_EMAIL_SERVICE` | SR |
| `careers` | HR (résumé attached, PDF/DOC/DOCX ≤ 4 MB) | `LEADS_EMAIL_HR` | CA |
| `general` | Front desk | `LEADS_EMAIL_GENERAL` | GN |

Delivery is pluggable:
- **Email:** set `RESEND_API_KEY` (resend.com, free tier) and verify your sending domain.
- **CRM:** set `CRM_WEBHOOK_URL`. Each lead is POSTed as JSON (works with Zoho Flow, HubSpot workflows, Make, Zapier or your own CRM).
- With neither set, leads are only logged to the server console. That's fine for development; **don't launch like this**.

The route validates input, has a honeypot for spam bots, and returns a reference ID that the user sees on screen. For production, consider adding rate limiting (e.g. Vercel KV / Upstash) or Cloudflare Turnstile.

## Before launch: checklist

**Content the client must supply**
- [ ] Phone, B2B phone, WhatsApp, emails, HQ address, Google Maps embed → `site.ts`
- [ ] Instagram / YouTube / LinkedIn / Facebook URLs → `site.ts`
- [ ] Hero 3D animation (`/public/media/hero.mp4`, ideally < 8 MB, H.264, plus a poster JPG) → `site.hero`
- [ ] Per-centre address, landmark, hours, phone and now-screening shows → `centers.ts`
- [ ] Confirm the **Dugarmata** location (pin currently placed at Dongargarh, Chhattisgarh)
- [ ] Client logo files (SVG/PNG) in `/public/clients/`, then set `logo` in `clients` → `catalog.ts`. Get written permission to use government and brand logos
- [ ] Show stills / dome & room photos → `image` on each show; gallery sections
- [ ] **Real, consented** visitor and partner testimonials → `visitorTestimonials`, `partnerTestimonials`
- [ ] Actual royalty %, typical running costs and show length for the ROI calculator → `roiDefaults`
- [ ] Guidelines specs: floor area per tier, ceiling height, power load, internet, HVAC; visitor age/health policy → `guidelines/page.tsx`

**Content decisions**
- PRD was followed over the decks: 3 tiers (₹2L / ₹3L / ₹5L), 40+ shows, Domes and 3D Rooms.
- Brand is spelled **Divyanubhuti** (as in the logo). The PRD uses "Divya Anubhuti".
- Sector revenue figures (₹10L+/mo tourism, ₹6–8L/mo F&B) are shown as *indicative*, with a disclaimer. Keep supporting data on file.

**Tech**
- [ ] Set env vars and send a test lead for each form
- [ ] Add analytics (GA4 / Plausible) and a cookie notice if required
- [ ] Privacy policy and terms pages (forms collect personal data, including résumés)
- [ ] Set `site.url` if the domain changes (used by the sitemap and OG tags)

## Notes

- India map outlines: `@svg-maps/india` (CC BY 4.0, see `src/content/INDIA_MAP_LICENSE.md`). This is the pre-2019 state layout; swap the paths if you need Ladakh shown as a separate UT. Pins are grouped by city.
- Respects `prefers-reduced-motion`; keyboard-accessible menus, map pins, tabs and forms.
