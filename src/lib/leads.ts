/**
 * Smart lead routing. Every form posts a hidden `category`; the API maps it to a team and inbox.
 * Shared by client (labels) and server (routing).
 */
export const LEAD_CATEGORIES = {
  franchise: { label: "Franchise application", team: "Franchise Sales", env: "LEADS_EMAIL_FRANCHISE", prefix: "FR" },
  tender: { label: "Project / tender inquiry", team: "Enterprise Projects", env: "LEADS_EMAIL_ENTERPRISE", prefix: "PT" },
  jv: { label: "Joint venture (5+ locations)", team: "Strategic JV Desk", env: "LEADS_EMAIL_JV", prefix: "JV" },
  location: { label: "Location partner proposal", team: "Expansion & Real Estate", env: "LEADS_EMAIL_EXPANSION", prefix: "LP" },
  distribution: { label: "Distribution ship application", team: "Franchise Sales", env: "LEADS_EMAIL_FRANCHISE", prefix: "DS" },
  sector: { label: "Sector collaboration", team: "Enterprise BD", env: "LEADS_EMAIL_BD", prefix: "SC" },
  service: { label: "Technical service request", team: "Technical Service Center", env: "LEADS_EMAIL_SERVICE", prefix: "SR" },
  careers: { label: "Job application", team: "HR", env: "LEADS_EMAIL_HR", prefix: "CA" },
  custom_film: { label: "Custom city / temple film", team: "Content Studio", env: "LEADS_EMAIL_BD", prefix: "CF" },
  general: { label: "General inquiry", team: "Front Desk", env: "LEADS_EMAIL_GENERAL", prefix: "GN" },
} as const;

export type LeadCategory = keyof typeof LEAD_CATEGORIES;

export function isLeadCategory(v: unknown): v is LeadCategory {
  return typeof v === "string" && v in LEAD_CATEGORIES;
}

export function makeLeadId(category: LeadCategory, now = new Date()) {
  const d = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${LEAD_CATEGORIES[category].prefix}-${d}-${rand}`;
}

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const lakh = (n: number) => `₹${(n / 100000).toLocaleString("en-IN", { maximumFractionDigits: 1 })} Lakh`;
