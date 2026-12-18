"use client";

import { useState } from "react";
import Link from "next/link";
import { Armchair, Check, Glasses, Maximize2, Ruler, Users } from "lucide-react";
import { franchiseKit, tiers, type Tier } from "@/content/catalog";
import { inr } from "@/lib/leads";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { Tbd } from "./ui";

/** Clickable investment tiers (brief §7): clicking a card opens an animated pop-up with everything included. */
export function TierCards() {
  const [open, setOpen] = useState<Tier | null>(null);

  return (
    <>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {tiers.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setOpen(t)}
            aria-haspopup="dialog"
            className={`group relative flex flex-col rounded-[2rem] p-8 text-left transition duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 ${t.highlight ? "bg-plum-700 text-white shadow-2xl lg:-my-4 lg:py-12" : "card hover:border-saffron-300 hover:shadow-xl"}`}
          >
            {t.highlight && <span className="absolute -top-3 left-8 rounded-full bg-saffron-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Most chosen</span>}
            <p className={`text-sm font-semibold uppercase tracking-wider ${t.highlight ? "text-saffron-400" : "text-saffron-600"}`}>{t.name}</p>
            <p className="mt-3 font-display text-5xl font-bold">{inr(t.price)}</p>
            <p className={`text-sm ${t.highlight ? "text-white/60" : "text-ink/50"}`}>Total investment</p>
            <div className={`mt-7 grid grid-cols-2 gap-3 rounded-2xl p-4 ${t.highlight ? "bg-white/10" : "bg-plum-50"}`}>
              <div><p className="font-display text-3xl font-bold">{t.headsets}</p><p className={`text-xs ${t.highlight ? "text-white/60" : "text-ink/55"}`}>Meta VR headsets</p></div>
              <div><p className="font-display text-3xl font-bold">{t.chairs}</p><p className={`text-xs ${t.highlight ? "text-white/60" : "text-ink/55"}`}>360° moving chairs</p></div>
            </div>
            <p className={`mt-6 text-sm leading-relaxed ${t.highlight ? "text-white/75" : "text-ink/65"}`}><b className={t.highlight ? "text-white" : "text-plum-700"}>Ideal for:</b> {t.fit}</p>
            <span className={`mt-auto pt-8`}>
              <span className={`${t.highlight ? "btn-primary" : "btn-outline"} w-full`}>
                <Maximize2 size={15} /> See everything included
              </span>
            </span>
          </button>
        ))}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `${open.name} · ${inr(open.price)}` : ""} wide>
        {open && (
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Glasses, n: open.headsets, l: "Meta VR headsets" },
                { icon: Armchair, n: open.chairs, l: "360° motion chairs" },
                { icon: Users, n: open.chairs, l: "Visitors per show" },
                { icon: Ruler, n: open.space ?? <Tbd>sq. ft.</Tbd>, l: "Minimum space" },
              ].map((x, i) => (
                <div key={x.l} className="rounded-2xl bg-plum-50 p-4 [animation:modal-in_.4s_ease-out_both]" style={{ animationDelay: `${80 + i * 60}ms` }}>
                  <x.icon size={20} className="text-saffron-500" />
                  <p className="mt-2 font-display text-2xl font-bold text-plum-700">{x.n}</p>
                  <p className="text-xs text-ink/55">{x.l}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-ink/70"><b className="text-plum-700">Ideal for:</b> {open.fit}</p>

            <h3 className="mt-8 text-lg font-semibold text-plum-700">Complete deliverables</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {franchiseKit.map((k, i) => (
                <li key={k.title} className="flex gap-3 rounded-2xl border border-plum-100 bg-white p-4 [animation:modal-in_.4s_ease-out_both]" style={{ animationDelay: `${200 + i * 45}ms` }}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-saffron-50 text-saffron-600"><Icon name={k.icon} size={18} /></span>
                  <span>
                    <span className="block text-sm font-semibold text-plum-700">{k.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-ink/60">{k.body}</span>
                  </span>
                </li>
              ))}
            </ul>

            <ul className="mt-6 space-y-2 text-sm text-ink/70">
              <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-saffron-500" />Ready-to-run shows from the 40+ library, refreshed every 3–4 months</li>
              <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-saffron-500" />Centre must follow Divyanubhuti&apos;s design, operating and content SOPs</li>
              <li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-saffron-500" />A transparent, nominal royalty supports content updates, software licensing and brand marketing (<Tbd>royalty %</Tbd>)</li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#apply-franchise" onClick={() => setOpen(null)} className="btn-primary">Apply for {open.name}</Link>
              <Link href="/start-a-centre" className="btn-outline">How to start a centre</Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
