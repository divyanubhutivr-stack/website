"use client";

import { useEffect, useRef, useState } from "react";
import { LeadForm } from "./LeadForm";
import { baseContactFields, type Field } from "@/lib/fields";
import { tiers } from "@/content/catalog";
import type { LeadCategory } from "@/lib/leads";

const TABS: { id: LeadCategory; label: string; fields: Field[]; submit: string }[] = [
  {
    id: "franchise",
    label: "Franchise",
    submit: "Apply for franchise",
    fields: [
      ...baseContactFields,
      { name: "tier", label: "Preferred model", type: "select", required: true, options: tiers.map((t) => `${t.name} — ₹${t.price / 100000} Lakh (${t.chairs} seats)`) },
      { name: "venue_type", label: "Venue type", type: "select", options: ["Fort / heritage site", "Temple", "Mall", "Restaurant / food court", "Hotel / resort", "Theme / water / snow park", "Railway station", "Beach / recreation", "Other"] },
      { name: "location", label: "Proposed location (address / landmark)", span: 2 },
      { name: "permission", label: "Do you have permission for the space?", type: "select", options: ["Yes", "In progress", "Not yet"] },
      { name: "space", label: "Available space (sq. ft.)", type: "number", min: 0 },
      { name: "message", label: "Message", type: "textarea" },
    ],
  },
  {
    id: "tender",
    label: "Project / Tender",
    submit: "Submit project inquiry",
    fields: [
      ...baseContactFields,
      { name: "org_type", label: "Organisation type", type: "select", required: true, options: ["Government tourism department", "Museum", "Smart city initiative", "Corporate brand", "Other"] },
      { name: "solution", label: "Solution needed", type: "select", options: ["VR installation", "Immersive Dome", "3D Projection Room", "Architectural Projection Mapping", "Not sure yet"] },
      { name: "tender_ref", label: "Tender / RFP reference (if any)", span: 2 },
      { name: "message", label: "Project brief", type: "textarea", required: true },
    ],
  },
  {
    id: "jv",
    label: "Joint Venture",
    submit: "Apply for joint venture",
    fields: [
      ...baseContactFields,
      { name: "locations", label: "Number of locations committed", type: "number", required: true, min: 5 },
      { name: "business", label: "Business / group name" },
      { name: "cities", label: "Target cities / regions", span: 2 },
      { name: "message", label: "About your business", type: "textarea" },
    ],
  },
  {
    id: "location",
    label: "Location Partner",
    submit: "Propose this location",
    fields: [
      ...baseContactFields,
      { name: "property_type", label: "Property type", type: "select", required: true, options: ["Mall", "Temple trust", "Heritage site", "Commercial property", "Other"] },
      { name: "footfall", label: "Approx. daily footfall", type: "number", min: 0 },
      { name: "address", label: "Property address", span: 2, required: true },
      { name: "space", label: "Space offered (sq. ft.)", type: "number", min: 0 },
      { name: "message", label: "Why is this a premium location?", type: "textarea" },
    ],
  },
];

export function PartnerForms() {
  const [tab, setTab] = useState<LeadCategory>("franchise");

  // Deep-link support: /franchise#apply-jv
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#apply-(\w+)/);
      if (m && TABS.some((t) => t.id === m[1])) setTab(m[1] as LeadCategory);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // On phones the tab strip scrolls sideways: keep the chosen tab in view.
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strip = tabsRef.current;
    const el = strip?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (strip && el) strip.scrollTo({ left: el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [tab]);

  const active = TABS.find((t) => t.id === tab)!;

  return (
    <div className="card overflow-hidden">
      <div ref={tabsRef} className="relative flex snap-x gap-1 overflow-x-auto border-b border-plum-100 bg-plum-50/50 p-2 [scrollbar-width:none]" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === tab}
            onClick={() => setTab(t.id)}
            className={`shrink-0 snap-start whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition ${t.id === tab ? "bg-white text-plum-700 shadow-sm" : "text-ink/55 hover:text-plum-600"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="p-5 sm:p-8">
        {tab === "jv" && (
          <p className="mb-6 rounded-xl bg-saffron-50 px-4 py-3 text-sm text-saffron-700">Joint ventures are offered only to partners committing to <b>5 or more locations</b> together.</p>
        )}
        <LeadForm key={tab} category={tab} fields={active.fields} submitLabel={active.submit} />
      </div>
    </div>
  );
}
