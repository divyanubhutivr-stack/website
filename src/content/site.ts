/**
 * Global site content — the single place to edit company details.
 * Any value set to `null` renders as a visible "to be added" placeholder on the site,
 * so nothing unconfirmed ever looks real.
 */
export const site = {
  name: "Divyanubhuti",
  legalName: "Divyanubhuti Technologies",
  tagline: "Experience the world with us!",
  domain: "www.divyanubhuti.tech",
  url: "https://www.divyanubhuti.tech",

  contact: {
    phone: null as string | null, // e.g. "+91 98XXXXXXXX"
    b2bPhone: null as string | null,
    whatsapp: null as string | null,
    email: null as string | null, // e.g. "info@divyanubhuti.tech"
    b2bEmail: null as string | null,
    serviceEmail: null as string | null,
    address: null as string | null, // Corporate HQ, full postal address
    mapEmbedUrl: null as string | null, // Google Maps "Embed a map" iframe src
  },

  socials: {
    instagram: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
    facebook: null as string | null,
  },

  /** Hero 3D animation. Drop the file in /public/media and set the path, e.g. "/media/hero.mp4". */
  hero: {
    video: null as string | null,
    poster: null as string | null,
  },

  stats: {
    centres: 32,
    states: 9,
    showLibrary: "40+",
    gujaratPlanned: "20+",
  },
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/experiences", label: "Experiences" },
  { href: "/franchise", label: "Franchise" },
  { href: "/sectors", label: "Sectors" },
  { href: "/start-a-centre", label: "Start a Centre" },
];

export const navMore = [
  { href: "/new-products", label: "New Products ✦" },
  { href: "/collaboration", label: "Collaboration & Tenders" },
  { href: "/distribution", label: "Distribution Ship" },
  { href: "/service-center", label: "VR Service Centers" },
  { href: "/policies", label: "SOPs, Policies & Agreements" },
  { href: "/guidelines", label: "Centre Guidelines" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

/**
 * Live content alerts (notification bell + top bar).
 * CMS stand-in: add a new object at the top to publish an alert. Newest first.
 */
export type Alert = { id: string; title: string; body?: string; href?: string; date: string };

export const alerts: Alert[] = [
  {
    id: "2026-12-now-screening",
    title: "Now screening at select centres: Underwater Dwarka, Kailash Mansarovar & Ram Setu",
    href: "/experiences#shows",
    date: "2026-12-14",
  },
  {
    id: "2026-12-festive",
    title: "Festive editions for Mahashivratri, Janmashtami, Navratri & Diwali",
    body: "Shows refresh every 3–4 months and on major festivals. Turn on alerts to hear first.",
    href: "/experiences#shows",
    date: "2026-12-10",
  },
];
