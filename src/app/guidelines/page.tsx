import type { Metadata } from "next";
import Link from "next/link";
import { Building2, HeartHandshake, ShieldCheck } from "lucide-react";
import { PageHero, SectionHead, Tbd } from "@/components/ui";
import { tiers } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Centre Guidelines",
  description: "Location eligibility, hygiene & safety SOPs and brand compliance standards for Divyanubhuti centres.",
};

const eligibility = [
  "A prime spot with high visibility",
  "Regular flow of tourists and visitors",
  "Easy access for visitors",
  "Minimum space of 10 × 8 sq. ft.",
  "One strong communicator & salesperson",
  "Permission to open a centre at that place",
];

const infra = ["Ceiling height", "Dedicated electrical load", "Internet connectivity", "Air-conditioning / ventilation"];

const hygiene = [
  "Sanitise every VR headset and moving chair after every single show.",
  "Clean VR lenses only with the supplied lens-cleaning liquid.",
  "Follow visitor age and safety guidelines before every session.",
  "Greet visitors with the standard script; manage the queue to the posted show schedule.",
  "Keep CCTV running during operating hours.",
];

const compliance = [
  "Use only approved Divyanubhuti logos, flex designs, uniforms and menu cards.",
  "Keep ambient sound controlled and respectful of the venue.",
  "Present spiritual and historical themes with full sanctity — no unapproved edits or content.",
];

export default function GuidelinesPage() {
  return (
    <>
      <PageHero eyebrow="Centre guidelines" title="One standard, every centre." lede="The official standards for partners and property owners, so every visitor gets the same quality, safety and respect." />

      <section className="wrap grid gap-12 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Building2 className="text-saffron-500" size={30} />
          <SectionHead title="Location eligibility" lede="If you can tick these six boxes, you can open a Divyanubhuti centre." />
          <ul className="mt-8 space-y-3">
            {eligibility.map((e, i) => (
              <li key={e} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-plum-100">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-plum-500 text-xs font-bold text-white">{i + 1}</span>
                <span className="text-[15px]">{e}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink/60">Best places: forts, temples, adventure parks, gaming zones, ropeways, museums, aquariums, snow parks, hotels & restaurants.</p>
        </div>
        <div className="card overflow-x-auto p-2">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="px-4 pb-2 pt-4 text-left text-xs font-semibold uppercase tracking-wider text-plum-500">Infrastructure by tier</caption>
            <thead>
              <tr className="border-b border-plum-100 text-ink/60">
                <th className="px-4 py-3 font-medium">Requirement</th>
                {tiers.map((t) => <th key={t.id} className="px-4 py-3 font-medium">{t.name}<br /><span className="text-xs text-ink/40">{t.chairs} seats</span></th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-50">
              <tr>
                <td className="px-4 py-3 font-medium text-plum-700">Minimum floor area</td>
                {tiers.map((t, i) => <td key={t.id} className="px-4 py-3">{i === 0 ? "10 × 8 sq. ft." : <Tbd>sq. ft.</Tbd>}</td>)}
              </tr>
              {infra.map((r) => (
                <tr key={r}>
                  <td className="px-4 py-3 font-medium text-plum-700">{r}</td>
                  {tiers.map((t) => <td key={t.id} className="px-4 py-3"><Tbd>spec</Tbd></td>)}
                </tr>
              ))}
              <tr>
                <td className="px-4 py-3 font-medium text-plum-700">Frontage</td>
                <td colSpan={3} className="px-4 py-3">High-visibility frontage facing visitor flow</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <ShieldCheck className="text-saffron-500" size={30} />
            <h2 className="mt-4 text-2xl font-semibold text-plum-700">Hygiene, safety & operations</h2>
            <ul className="mt-6 space-y-4">
              {hygiene.map((h) => <li key={h} className="flex gap-3 text-ink/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />{h}</li>)}
            </ul>
            <p className="mt-6 text-sm text-ink/55">Minimum age and health advisories: <Tbd>visitor safety policy</Tbd></p>
          </div>
          <div className="card p-8">
            <HeartHandshake className="text-saffron-500" size={30} />
            <h2 className="mt-4 text-2xl font-semibold text-plum-700">Cultural sanctity & brand compliance</h2>
            <ul className="mt-6 space-y-4">
              {compliance.map((h) => <li key={h} className="flex gap-3 text-ink/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />{h}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/start-a-centre" className="btn-primary">How to start a centre</Link>
              <Link href="/policies" className="btn-outline">SOPs, policies & agreements</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
