# Divyanubhuti — Website (Next.js)

Production codebase for **www.divyanubhuti.tech**, built from the *Complete Website Redesign & Development Blueprint* (PRD) and the company decks.

- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · lucide-react icons
- **Fonts:** Eczar (heritage headings), Poppins (wordmark, matches the logo) + Inter (body), self-hosted via `@fontsource`. No Google Fonts calls.
- **Pages:** 13 static pages, plus one API route for all forms.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in inboxes / keys (optional for local dev)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Deploy to Vercel (recommended) or any Node host. Add the variables from `.env.example` in the host's dashboard.

## Sitemap → files

Built from the PRD, then reworked to follow the **Website Improvement & Redesign Brief** (§ numbers below refer to it).

| Page | Route | File |
|---|---|---|
| Home: short summary + pathways (§11) | `/` | `src/app/page.tsx` |
| About: Vision, Goal, Mission, Journey (§5) | `/about` | `src/app/about/page.tsx` |
| New products: Spiritual Dome, Immersive Darshan Room, AntarYatra (no prices shown) | `/new-products` | `src/app/new-products/page.tsx` (content in `newProducts`, `chakras` in `catalog.ts`; concept images in `/public/media/products/`) |
| Experiences: product walkthroughs, signature darshans, centre locations, videos, upcoming (§2–4, §11) | `/experiences` | `src/app/experiences/page.tsx` |
| Franchise: plan pop-ups, JV flow, kit (§7) | `/franchise` | `src/app/franchise/page.tsx` |
| Sectors: 6 sectors with strategy pop-ups (§8) | `/sectors` | `src/app/sectors/page.tsx` |
| How to start a centre (§9) | `/start-a-centre` | `src/app/start-a-centre/page.tsx` |
| Collaboration — content, project & tender (§11) | `/collaboration` | `src/app/collaboration/page.tsx` |
| Distribution ship (§11) | `/distribution` | `src/app/distribution/page.tsx` |
| SOPs, policies & agreement basics (§10) | `/policies` | `src/app/policies/page.tsx` |
| VR Service Centers (§11) | `/service-center` | `src/app/service-center/page.tsx` |
| Centre guidelines | `/guidelines` | `src/app/guidelines/page.tsx` |
| Careers · Contact | `/careers` · `/contact` | `src/app/careers`, `src/app/contact` |

Deep links that work: `/experiences?state=Gujarat#locator`, `/franchise#apply-jv` (also `#apply-franchise`, `#apply-tender`, `#apply-location`).

## Editing content (CMS stand-in)

All copy and data live in `src/content/` and are typed:

| File | What it holds |
|---|---|
| `site.ts` | Phone, email, address, map embed, social links, hero video, stats, nav, **live alerts** (notification bell + top bar) |
| `centers.ts` | All 32 centres: name, city, state, coordinates, address, hours, phone, now-screening |
| `catalog.ts` | Shows (`signature`, `image` for 3D renders), products (`image`, `video`, walkthrough), franchise tiers (`space`), kit, partnership models, JV steps, start-a-centre steps (`time`), the 6 sectors with their pop-up guides (`image`), clients (`logo`), centre photos, videos, upcoming projects, vision/goal/mission/journey, ROI defaults |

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
| `distribution` | Franchise Sales | `LEADS_EMAIL_FRANCHISE` | DS |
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

**Content the client must supply** (each shows as an orange [placeholder] until filled)
- [ ] Phone, B2B phone, WhatsApp, emails, HQ address, Google Maps embed → `site.ts`
- [ ] Instagram / YouTube / LinkedIn / Facebook URLs → `site.ts`
- [ ] Hero showcase video with VFX & motion graphics (`/public/media/hero.mp4`, < 8 MB, H.264, plus poster) → `site.hero` (§1)
- [ ] 3D renders for Underwater Dwarka, Kailash Mansarovar, Ramsetu, Govardhan Leela → `image` on each show (§2)
- [ ] Real photographs of centres → `centrePhotos` (§2)
- [ ] Visitor experience videos and video testimonials (YouTube links or mp4) → `videos` (§2)
- [ ] Photo + demo video of the VR setup, Dome and 3D Room → `productPillars[].image / video` (§3)
- [ ] Sector photos (temple, station, mall, snow park…) → `sectors[].image` (§8)
- [ ] Official client logos (with written permission) in `/public/clients/` → `clients[].logo` (§6)
- [ ] Vision / Goal / Mission wording from the earlier company PDF → `foundation` in `catalog.ts` (§5; current text is drafted from the decks)
- [ ] Approval and setup durations per step → `startSteps[].time` (§9)
- [ ] Agreement specifics: royalty %, term, territory, renewal & exit; brand book → `src/app/policies/page.tsx` (§10)
- [ ] Distribution ship terms: region & exclusivity, investment, commission, targets → `src/app/distribution/page.tsx` (§11)
- [ ] Upcoming launch timelines → `upcoming` (§11)
- [ ] Floor area for Growth & Scale plans → `tiers[].space`; infrastructure specs → `guidelines/page.tsx`
- [ ] Per-centre address and now-screening shows → `centers.ts` (centres are information-only: no call/booking links, §4)
- [ ] Confirm the **Dugarmata** location (pin currently placed at Dongargarh, Chhattisgarh)
- [ ] **Real, consented** visitor and partner testimonials → `visitorTestimonials`, `partnerTestimonials`
- [ ] Actual royalty %, typical running costs and show length for the ROI calculator → `roiDefaults`

**Content decisions**
- PRD was followed over the decks: 3 tiers (₹2L / ₹3L / ₹5L), 40+ shows, Domes and 3D Rooms.
- Sectors follow the brief: 6 categories (Hotels and Beaches removed; Snow Cities added; Food & Malls at ₹6.8L+).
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
