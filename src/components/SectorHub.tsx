"use client";

import { useRef, useState } from "react";
import { Check, ChevronRight, MapPin, Tag } from "lucide-react";
import { sectors, type Sector } from "@/content/catalog";
import { baseContactFields } from "@/lib/fields";
import { Icon } from "./Icon";
import { LeadForm } from "./LeadForm";
import { Modal } from "./Modal";
import { MediaSlot } from "./ui";

/** Sector cards with imagery + revenue benchmark; each opens a strategy pop-up guide (brief §8). */
export function SectorHub() {
  const [guide, setGuide] = useState<Sector | null>(null);
  const [selected, setSelected] = useState<string>("");
  const formRef = useRef<HTMLDivElement>(null);

  const applyFor = (s: Sector) => {
    setGuide(null);
    setSelected(s.label);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sectors.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setGuide(s)}
            aria-haspopup="dialog"
            className="card group flex flex-col overflow-hidden text-left transition duration-300 hover:-translate-y-1.5 hover:border-saffron-300 hover:shadow-xl"
          >
            <MediaSlot src={s.image} alt={s.title} label={`${s.title} photo`} theme={s.theme} className="aspect-[16/9]">
              <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/90 text-saffron-600 shadow"><Icon name={s.icon} /></span>
              <span className="absolute right-4 top-4 rounded-full bg-plum-900/70 px-3 py-1.5 font-display text-sm font-bold text-gold-300 backdrop-blur">{s.metric}</span>
            </MediaSlot>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold text-plum-700">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.tagline}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-saffron-600">
                Open the strategy guide <ChevronRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-ink/50">Revenue figures are indicative benchmarks per centre per month from existing centres. They are not a guarantee; results vary by location.</p>

      <Modal open={!!guide} onClose={() => setGuide(null)} title={guide?.title ?? ""} wide>
        {guide && (
          <div>
            <MediaSlot src={guide.image} alt={guide.title} label={`${guide.title} photo`} theme={guide.theme} className="-mx-6 -mt-6 aspect-[21/9] sm:-mx-8 sm:-mt-8">
              <span className="absolute bottom-4 right-4 rounded-full bg-plum-900/75 px-4 py-2 font-display text-lg font-bold text-gold-300 backdrop-blur">{guide.metric}</span>
            </MediaSlot>
            <p className="mt-6 leading-relaxed text-ink/75">{guide.guide.intro}</p>

            <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-plum-500">Site types where setups succeed</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {guide.guide.siteTypes.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-plum-100 bg-white px-3 py-1.5 text-sm text-plum-700"><MapPin size={13} className="text-saffron-500" />{t}</li>
              ))}
            </ul>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {guide.guide.sections.map((sec) => (
                <div key={sec.title} className="rounded-2xl bg-plum-50 p-5">
                  <h3 className="font-semibold text-plum-700">{sec.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink/75">
                    {sec.points.map((p) => <li key={p} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-saffron-500" />{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="mt-7 text-sm font-semibold uppercase tracking-wider text-plum-500">How to apply & set up</h3>
            <ol className="mt-3 space-y-2">
              {guide.guide.apply.map((a, i) => (
                <li key={a} className="flex items-start gap-3 text-sm text-ink/75">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-saffron-500 text-xs font-bold text-white">{i + 1}</span>{a}
                </li>
              ))}
            </ol>

            <button onClick={() => applyFor(guide)} className="btn-primary mt-8">Apply for {guide.title}</button>
          </div>
        )}
      </Modal>

      <div ref={formRef} id="collaborate" className="mt-20 grid scroll-mt-28 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Sector collaboration</p>
          <h2 className="h-section mt-3">Tell us about your venue</h2>
          <p className="lede mt-4">Pick your sector and our business development team will follow up with a plan sized for your footfall.</p>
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
              { name: "sector", label: "Sector", type: "select", required: true, options: sectors.map((s) => s.label), span: 2 },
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
