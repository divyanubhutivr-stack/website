import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye, Target } from "lucide-react";
import { LogoWall } from "@/components/blocks";
import { Ornament, PageHero, SectionHead } from "@/components/ui";
import { foundation, journey, panchatatva } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Vision, Goal, Mission & Journey",
  description: "Divyanubhuti's vision, goal and mission: re-conserving spiritual and historical heritage through VR, immersive domes and 3D projection — and the journey so far.",
};

const pillars = [
  { id: "vision", icon: Eye, title: "Vision", body: foundation.vision },
  { id: "goal", icon: Target, title: "Goal", body: foundation.goal },
  { id: "mission", icon: Compass, title: "Mission", body: foundation.mission },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Divyanubhuti"
        title="Ancient wisdom. Sacred heritage. Modern immersive technology."
        lede="Divyanubhuti stands at the forefront of Spiritual and Heritage Re-conservation and the modern immersive experience industry. We blend deep historical research with visualization technology to preserve, reconstruct and present sacred traditions for today's generation."
      >
        <Link href="#journey" className="btn-primary">Our journey</Link>
        <Link href="/experiences" className="btn-ghost text-white">See the experiences</Link>
      </PageHero>

      <section className="wrap py-24">
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <article key={p.id} id={p.id} className={`scroll-mt-24 rounded-[2rem] p-8 ${i === 1 ? "bg-plum-700 text-white" : "card"}`}>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${i === 1 ? "bg-saffron-500 text-white" : "bg-saffron-50 text-saffron-600"}`}><p.icon size={26} /></span>
              <h2 className={`mt-6 text-3xl font-bold ${i === 1 ? "text-white" : "text-plum-700"}`}>{p.title}</h2>
              <p className={`mt-4 leading-relaxed ${i === 1 ? "text-white/80" : "text-ink/70"}`}>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="wrap text-center">
          <Ornament />
          <h2 className="h-section mt-4">The Panchatatva Foundation</h2>
          <p className="lede mx-auto mt-4 max-w-2xl">Every Divyanubhuti film is built on these five pillars.</p>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-5">
            {panchatatva.map((p, i) => (
              <li key={p} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-plum-100">
                <span className="font-display text-3xl font-bold text-gold-500">{i + 1}</span>
                <p className="mt-2 text-sm font-semibold text-plum-700">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="journey" className="wrap scroll-mt-24 py-24">
        <SectionHead eyebrow="Journey" title="From a single idea to a growing network" />
        <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
          {journey.map((j, i) => (
            <li key={j.step} className="relative">
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-bold text-white ${i === journey.length - 1 ? "bg-saffron-500" : "bg-plum-500"}`}>{i + 1}</span>
                <span className="hidden h-0.5 flex-1 bg-gradient-to-r from-plum-200 to-transparent md:block" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-saffron-600">{j.step}</p>
              <h3 className="mt-1 text-xl font-semibold text-plum-700">{j.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{j.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-plum-100 bg-white py-14">
        <p className="wrap text-center text-xs font-semibold uppercase tracking-[0.18em] text-plum-500">Organisations we work with</p>
        <div className="mt-6"><LogoWall /></div>
      </section>
    </>
  );
}
