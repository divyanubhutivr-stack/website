"use client";

import { useRef, useState } from "react";
import { BedDouble, FerrisWheel, Flame, Landmark, ShoppingBag, Sparkles, Tag, TrainFront, UtensilsCrossed, Waves, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { BedDouble, FerrisWheel, Flame, Landmark, ShoppingBag, TrainFront, UtensilsCrossed, Waves };
import { sectors } from "@/content/catalog";
import { LeadForm } from "./LeadForm";
import { baseContactFields } from "@/lib/fields";

export function SectorHub() {
  const [selected, setSelected] = useState<string>("");
  const formRef = useRef<HTMLDivElement>(null);

  const choose = (label: string) => {
    setSelected(label);
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {sectors.map((s, i) => {
          const Icon = ICONS[s.icon] ?? Sparkles;
          const feature = i < 2;
          return (
            <article
              key={s.id}
              className={`group flex flex-col rounded-3xl p-6 transition hover:-translate-y-1 ${feature ? "bg-plum-700 text-white" : "card"}`}
            >
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${feature ? "bg-saffron-500 text-white" : "bg-saffron-50 text-saffron-600"}`}>
                <Icon size={22} />
              </div>
              <p className={`mt-5 text-[11px] font-semibold uppercase tracking-wider ${feature ? "text-saffron-400" : "text-saffron-600"}`}>{s.value}</p>
              <h3 className={`mt-1 text-lg font-semibold leading-snug ${feature ? "" : "text-plum-700"}`}>{s.title}</h3>
              {s.metric && <p className={`mt-3 font-display text-2xl font-bold ${feature ? "text-white" : "text-plum-600"}`}>{s.metric}</p>}
              <p className={`mt-3 text-sm leading-relaxed ${feature ? "text-white/70" : "text-ink/65"}`}>{s.body}</p>
              <button
                onClick={() => choose(s.label)}
                className={`mt-auto pt-6 text-left text-sm font-semibold ${feature ? "text-saffron-400" : "text-saffron-600"}`}
              >
                {s.cta} →
              </button>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-ink/50">Revenue figures are indicative benchmarks from existing centres and are not a guarantee; results vary by location.</p>

      <div ref={formRef} id="collaborate" className="mt-20 scroll-mt-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Sector collaboration</p>
          <h2 className="h-section mt-3">Tell us about your venue</h2>
          <p className="lede mt-4">Pick your industry and our business development team will follow up with a plan sized for your footfall.</p>
          {selected && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-saffron-50 px-4 py-2 text-sm font-medium text-saffron-700">
              <Tag size={14} /> Sector: {selected}
            </p>
          )}
        </div>
        <div className="card p-6 sm:p-8">
          <LeadForm
            key={selected}
            category="sector"
            defaults={{ sector: selected }}
            submitLabel="Request collaboration"
            fields={[
              { name: "sector", label: "Industry / sector", type: "select", required: true, options: sectors.map((s) => s.label), span: 2 },
              ...baseContactFields,
              { name: "venue", label: "Venue name & location", span: 2 },
              { name: "footfall", label: "Approx. daily footfall", type: "number", min: 0 },
              { name: "space", label: "Available space (sq. ft.)", type: "number", min: 0 },
              { name: "message", label: "Anything else we should know?", type: "textarea" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
