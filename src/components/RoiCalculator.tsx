"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { roiDefaults, tiers } from "@/content/catalog";
import { inr } from "@/lib/leads";

function Slider({ label, value, set, min, max, step, fmt }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-medium text-white/80">{label}</label>
        <span className="font-display text-lg font-semibold text-white">{fmt(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-saffron-500" aria-label={label} />
    </div>
  );
}

export function RoiCalculator() {
  const [tierId, setTierId] = useState("growth");
  const [visitors, setVisitors] = useState(roiDefaults.dailyVisitors);
  const [price, setPrice] = useState(roiDefaults.ticketPrice);
  const [days, setDays] = useState(roiDefaults.operatingDays);
  const [opex, setOpex] = useState(roiDefaults.monthlyOpex);
  const [royalty, setRoyalty] = useState(roiDefaults.royaltyPct);

  const tier = tiers.find((t) => t.id === tierId)!;
  const capacity = Math.floor(((roiDefaults.hoursPerDay * 60) / roiDefaults.showMinutes) * tier.chairs);
  const effective = Math.min(visitors, capacity);
  const gross = effective * price * days;
  const royaltyAmt = (gross * royalty) / 100;
  const net = gross - royaltyAmt - opex;
  const payback = net > 0 ? tier.price / net : Infinity;

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-plum-800 text-white lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6 p-7 sm:p-10">
        <div>
          <p className="text-sm font-medium text-white/80">Franchise tier</p>
          <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup">
            {tiers.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={t.id === tierId}
                onClick={() => setTierId(t.id)}
                className={`rounded-xl border px-3 py-3 text-left transition ${t.id === tierId ? "border-saffron-500 bg-saffron-500/15" : "border-white/15 hover:border-white/30"}`}
              >
                <p className="text-xs text-white/60">{t.name}</p>
                <p className="font-display font-semibold">₹{t.price / 100000}L · {t.chairs} seats</p>
              </button>
            ))}
          </div>
        </div>
        <Slider label="Estimated visitors per day" value={visitors} set={setVisitors} min={10} max={600} step={10} fmt={(n) => `${n}`} />
        <Slider label="Ticket price" value={price} set={setPrice} min={50} max={500} step={10} fmt={inr} />
        <Slider label="Operating days per month" value={days} set={setDays} min={15} max={31} step={1} fmt={(n) => `${n}`} />
        <Slider label="Monthly running cost (rent, staff, power)" value={opex} set={setOpex} min={0} max={300000} step={5000} fmt={inr} />
        <Slider label="Royalty %" value={royalty} set={setRoyalty} min={0} max={30} step={1} fmt={(n) => `${n}%`} />
      </div>

      <div className="flex flex-col justify-between gap-8 bg-[linear-gradient(160deg,#EC6223,#A93B0D)] p-7 sm:p-10">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-white/75">Projected monthly revenue</p>
          <p className="mt-2 font-display text-5xl font-bold">{inr(gross)}</p>
          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between border-b border-white/20 pb-2"><dt className="text-white/75">Royalty</dt><dd>− {inr(royaltyAmt)}</dd></div>
            <div className="flex justify-between border-b border-white/20 pb-2"><dt className="text-white/75">Running cost</dt><dd>− {inr(opex)}</dd></div>
            <div className="flex justify-between pt-1 text-base font-semibold"><dt>Monthly profit</dt><dd>{inr(net)}</dd></div>
          </dl>
        </div>
        <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
          <p className="text-sm text-white/80">Estimated payback on {inr(tier.price)}</p>
          <p className="mt-1 font-display text-3xl font-bold">
            {!Number.isFinite(payback) ? "Not reached" : payback < 1 ? "Under 1 month" : `${payback.toFixed(1)} months`}
          </p>
        </div>
        {visitors > capacity && (
          <p className="flex gap-2 text-xs text-white/90">
            <AlertTriangle size={15} className="shrink-0" /> {tier.chairs} seats can serve about {capacity} visitors a day ({roiDefaults.showMinutes}-min shows, {roiDefaults.hoursPerDay} hrs). Revenue is capped at that — consider a bigger tier.
          </p>
        )}
        <p className="text-[11px] leading-relaxed text-white/65">
          Illustrative estimate only, based on your inputs. Not a guarantee of earnings; actual results depend on location, season and operations.
        </p>
      </div>
    </div>
  );
}
