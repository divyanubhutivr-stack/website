import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, CheckCircle2, ScrollText } from "lucide-react";
import { Icon } from "@/components/Icon";
import { Ornament, PageHero, SectionHead, Tbd } from "@/components/ui";
import { startSteps, tiers } from "@/content/catalog";
import { inr } from "@/lib/leads";

export const metadata: Metadata = {
  title: "How to Start a Divyanubhuti Centre",
  description: "Step-by-step: how to start a Divyanubhuti VR Experience Centre, how to apply, approval timelines and end-to-end setup.",
};

const eligibility = ["A prime spot with high visibility", "Regular flow of tourists and visitors", "Easy access for visitors", "Minimum space of 10 × 8 sq. ft.", "One strong communicator & salesperson", "Permission to open a centre at that place"];

const sops = [
  { title: "Designing SOP", body: "Booth layout, structure, signage and branding follow Divyanubhuti's approved designs for your footprint." },
  { title: "Operating SOP", body: "Hygiene after every show, visitor safety checks, queue management, CCTV and the standard greeting script." },
  { title: "Content-running SOP", body: "Only approved Divyanubhuti shows, played through the official app, presented with full sanctity." },
];

export default function StartACentrePage() {
  return (
    <>
      <PageHero
        eyebrow="How to start a centre"
        title="Your centre, step by step."
        lede="Everything from choosing a location to opening day: how to apply, how long approvals take, and what Divyanubhuti does at each stage."
      >
        <Link href="/franchise#apply-franchise" className="btn-primary">Apply now</Link>
        <Link href="/franchise#models" className="btn-ghost text-white">Compare plans</Link>
      </PageHero>

      {/* SOP notice — prominent, before the steps (brief §9) */}
      <section className="wrap -mt-8 relative z-10">
        <div className="flex flex-col gap-4 rounded-3xl border-2 border-gold-400 bg-white p-6 shadow-xl sm:flex-row sm:items-center">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-400/20 text-gold-600"><ScrollText /></span>
          <p className="flex-1 text-ink/80"><b className="text-plum-700">Every Divyanubhuti centre must follow Divyanubhuti&apos;s designing, operating and content-running SOPs.</b> They are part of the franchise agreement and apply from day one.</p>
          <Link href="/policies" className="btn-outline shrink-0">Read SOPs & policies</Link>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead eyebrow="The journey" title="Eight steps from idea to opening day" />
        <ol className="relative mt-12 space-y-4 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-0.5 before:bg-gradient-to-b before:from-saffron-400 before:to-plum-200 sm:before:left-7">
          {startSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 sm:gap-6">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-plum-500 text-white shadow-lg sm:h-14 sm:w-14"><Icon name={s.icon} /></span>
              <div className="card flex-1 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-plum-700"><span className="text-saffron-600">Step {i + 1}.</span> {s.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/55"><CalendarClock size={14} className="text-saffron-500" />{s.time ?? <Tbd>Typical duration</Tbd>}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-ink/55">Total time from application to launch: <Tbd>approval & setup timeline</Tbd></p>
      </section>

      <section className="bg-sand py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Before you apply" title="Check your location" lede="If you can tick these six boxes, your location can qualify." />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {eligibility.map((e) => (
                <li key={e} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm ring-1 ring-plum-100"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-saffron-500" />{e}</li>
              ))}
            </ul>
            <Link href="/guidelines" className="mt-6 inline-block text-sm font-semibold text-saffron-600 hover:underline">Full centre guidelines →</Link>
          </div>
          <div>
            <SectionHead eyebrow="Pick a plan" title="Three investment tiers" />
            <ul className="mt-8 space-y-3">
              {tiers.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-plum-100">
                  <span><span className="block font-semibold text-plum-700">{t.name}</span><span className="text-sm text-ink/55">{t.headsets} headsets · {t.chairs} motion chairs</span></span>
                  <span className="font-display text-2xl font-bold text-plum-700">{inr(t.price)}</span>
                </li>
              ))}
            </ul>
            <Link href="/franchise#models" className="btn-plum mt-6">See what each plan includes</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="text-center">
          <Ornament />
          <SectionHead center title="The SOPs every centre follows" />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {sops.map((s) => (
            <div key={s.title} className="card p-7">
              <h3 className="text-xl font-semibold text-plum-700">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/franchise#apply-franchise" className="btn-primary">Apply for a franchise</Link>
          <Link href="/policies" className="btn-outline">SOPs, policies & agreement basics</Link>
        </div>
      </section>
    </>
  );
}
