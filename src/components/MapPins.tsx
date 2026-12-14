"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { INDIA_VIEWBOX } from "@/content/india-map";
import { centers, type Center } from "@/content/centers";
import { project } from "@/lib/geo";

type Cluster = { key: string; city: string; state: string; items: Center[]; x: number; y: number };

/** Pins are grouped by city so nearby centres (e.g. 3 in Jaisalmer) stay clickable. */
export function MapPins({ children }: { children: React.ReactNode }) {
  const clusters = useMemo<Cluster[]>(() => {
    const m = new Map<string, Center[]>();
    centers.forEach((c) => m.set(`${c.city}|${c.state}`, [...(m.get(`${c.city}|${c.state}`) || []), c]));
    return Array.from(m.entries()).map(([key, items]) => {
      const lat = items.reduce((a, c) => a + c.lat, 0) / items.length;
      const lng = items.reduce((a, c) => a + c.lng, 0) / items.length;
      return { key, city: items[0].city, state: items[0].state, items, ...project(lat, lng) };
    });
  }, []);
  const [active, setActive] = useState<Cluster | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <svg viewBox={INDIA_VIEWBOX} className="h-auto w-full" role="img" aria-label={`Map of India showing ${centers.length} Divyanubhuti centres`}>
        <defs>
          <radialGradient id="pinGlow">
            <stop offset="0%" stopColor="#EC6223" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#EC6223" stopOpacity="0" />
          </radialGradient>
        </defs>
        {children}
        <g>
          {clusters.map((k) => {
            const n = k.items.length;
            const r = n > 1 ? 6.5 + Math.min(n, 5) : 4;
            const on = active?.key === k.key;
            return (
              <g
                key={k.key}
                transform={`translate(${k.x} ${k.y})`}
                className="cursor-pointer outline-none"
                tabIndex={0}
                role="button"
                aria-label={`${k.city}, ${k.state}: ${n} centre${n > 1 ? "s" : ""}`}
                onMouseEnter={() => setActive(k)}
                onFocus={() => setActive(k)}
                onClick={() => setActive(k)}
              >
                <circle r={r + 8} fill="url(#pinGlow)" />
                <circle r={on ? r + 1.5 : r} className={`stroke-white transition-all ${on ? "fill-saffron-400" : "fill-saffron-500"}`} strokeWidth={1.4} />
                {n > 1 && (
                  <text textAnchor="middle" dy="0.35em" className="pointer-events-none fill-white font-display text-[9px] font-bold">{n}</text>
                )}
              </g>
            );
          })}
        </g>
        {active && (
          <circle cx={active.x} cy={active.y} r={9} className="pointer-events-none fill-none stroke-saffron-400" strokeWidth={1.5}>
            <animate attributeName="r" from="8" to="22" dur="1.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="1" to="0" dur="1.6s" repeatCount="indefinite" />
          </circle>
        )}
      </svg>

      <div className="absolute bottom-2 right-0 w-64 rounded-2xl border border-white/10 bg-plum-900/90 p-4 text-white shadow-2xl backdrop-blur sm:bottom-6" aria-live="polite">
        {active ? (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-saffron-400">
              ● Operational · {active.items.length} centre{active.items.length > 1 ? "s" : ""}
            </p>
            <p className="mt-1.5 font-display text-base font-semibold leading-snug">{active.city}, {active.state}</p>
            <ul className="mt-2 space-y-1 text-sm text-white/70">
              {active.items.map((c) => <li key={c.id}>{c.name}</li>)}
            </ul>
            <Link href={`/experiences?state=${encodeURIComponent(active.state)}#locator`} className="mt-3 inline-block text-xs font-semibold text-saffron-400 hover:underline">
              Centre details →
            </Link>
          </>
        ) : (
          <p className="text-sm text-white/70">Hover or tap a pin to preview a centre.</p>
        )}
      </div>
    </div>
  );
}
