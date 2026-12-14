"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Clock, Film, MapPin, Navigation, Phone, Search } from "lucide-react";
import { centers, states } from "@/content/centers";
import { Tbd } from "./ui";

/** On phones the list starts with this many centres, so the page stays short. Larger screens show all. */
const PHONE_PREVIEW = 6;

export function CenterLocator() {
  const [showAll, setShowAll] = useState(false);
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [query, setQuery] = useState<{ state: string; city: string }>({ state: "", city: "" });

  // Support deep links from the home-page map: /experiences?state=Rajasthan#locator
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("state");
    if (s && states.includes(s)) {
      setState(s);
      setQuery({ state: s, city: "" });
    }
  }, []);

  const cities = useMemo(
    () => Array.from(new Set(centers.filter((c) => !state || c.state === state).map((c) => c.city))).sort(),
    [state]
  );

  const results = centers.filter((c) => (!query.state || c.state === query.state) && (!query.city || c.city === query.city));

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setQuery({ state, city });
          setShowAll(false);
        }}
        className="card grid gap-3 p-3 sm:grid-cols-[1fr_1fr_auto] sm:p-4"
      >
        <label className="sr-only" htmlFor="loc-state">Select state</label>
        <select id="loc-state" value={state} onChange={(e) => { setState(e.target.value); setCity(""); }} className="field">
          <option value="">All states</option>
          {states.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label className="sr-only" htmlFor="loc-city">Select city</label>
        <select id="loc-city" value={city} onChange={(e) => setCity(e.target.value)} className="field">
          <option value="">All cities</option>
          {cities.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="btn-primary"><Search size={16} /> Search centres</button>
      </form>

      <p className="mt-6 text-sm text-ink/60" aria-live="polite">
        Showing <b className="text-plum-600">{results.length}</b> {results.length === 1 ? "centre" : "centres"}
        {query.city ? ` in ${query.city}` : query.state ? ` in ${query.state}` : " across India"}
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((c, i) => {
          const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name}, ${c.city}, ${c.state}`)}`;
          return (
            <article key={c.id} className={`card flex-col p-5 ${i >= PHONE_PREVIEW && !showAll ? "hidden sm:flex" : "flex"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-saffron-600">{c.venueType}</p>
                  <h3 className="mt-1 text-lg font-semibold leading-snug text-plum-700">{c.name}</h3>
                  <p className="text-sm text-ink/60">{c.city}, {c.state}</p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">Open</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-ink/70">
                <li className="flex gap-2.5"><MapPin size={15} className="mt-0.5 shrink-0 text-plum-400" />{c.address ?? <Tbd>Street address & landmark</Tbd>}</li>
                <li className="flex gap-2.5"><Film size={15} className="mt-0.5 shrink-0 text-plum-400" />{c.shows?.join(", ") ?? <Tbd>Now screening</Tbd>}</li>
                <li className="flex gap-2.5"><Clock size={15} className="mt-0.5 shrink-0 text-plum-400" />{c.hours ?? <Tbd>Hours</Tbd>}</li>
              </ul>
              <div className="mt-auto flex gap-2 pt-5">
                {c.phone ? (
                  <a href={`tel:${c.phone}`} className="btn-outline flex-1 !px-3 !py-2"><Phone size={14} /> Call</a>
                ) : (
                  <span className="btn-outline flex-1 cursor-not-allowed !px-3 !py-2 opacity-50" title="Phone number to be added"><Phone size={14} /> Call</span>
                )}
                <a href={maps} target="_blank" rel="noopener noreferrer" className="btn-plum flex-1 !px-3 !py-2"><Navigation size={14} /> Directions</a>
              </div>
            </article>
          );
        })}
      </div>

      {results.length > PHONE_PREVIEW && !showAll && (
        <button type="button" onClick={() => setShowAll(true)} className="btn-outline mt-5 w-full sm:hidden">
          Show all {results.length} centres <ChevronDown size={16} />
        </button>
      )}
    </div>
  );
}
