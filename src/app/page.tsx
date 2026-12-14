import Link from "next/link";
import { Hero } from "@/components/Hero";
import { IndiaMap } from "@/components/IndiaMap";
import { CtaBand, LogoWall, ProductPillars, Testimonials } from "@/components/blocks";
import { SectionHead, ArrowLink } from "@/components/ui";
import { partnerTestimonials, visitorTestimonials } from "@/content/catalog";
import { centers, states } from "@/content/centers";
import { site } from "@/content/site";

const journey = [
  { step: "The spark", title: "A vision to make the sacred accessible", body: "Born from a single idea: let anyone see holy places and ancient stories they could otherwise only hear about — regardless of distance, age or ability." },
  { step: "Flagship", title: "Jaisalmer becomes the benchmark", body: "Three live stations at Jaisalmer Fort, Kuldhara and Gadisar Lake proved the model inside one heritage city." },
  { step: "Expansion", title: `${site.stats.centres} centres across ${site.stats.states} states`, body: "Forts, temples, ropeways, museums, aquariums, snow parks and hospitality landmarks — from Rajasthan to Jharkhand." },
  { step: "Next", title: `Gujarat master franchise · ${site.stats.gujaratPlanned} stations planned`, body: "With Savani Heritage Pvt. Ltd. — 800+ temple & heritage restoration projects — we are scaling across Gujarat." },
];

const pillars = ["Deep Research", "Heritage & History", "Visualization", "Technology", "Spiritual Awakening"];

export default function Home() {
  const byState = states.map((s) => ({ s, n: centers.filter((c) => c.state === s).length })).sort((a, b) => b.n - a.n);

  return (
    <>
      <Hero />

      {/* Vision & Journey */}
      <section className="wrap grid gap-14 py-24 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHead eyebrow="What is Divyanubhuti" title="We make people see what they could only imagine." />
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/75">
            <p>
              Divyanubhuti stands at the forefront of <b className="text-plum-600">Spiritual and Heritage Re-conservation</b> and the modern immersive experience industry. We blend deep historical research with cutting-edge visualization technology to preserve, reconstruct and present sacred traditions and cultural marvels for today&apos;s generation.
            </p>
            <p>
              Across India and the world, countless profound stories remain hidden from public view, unreachable due to physical distance, or confined to imagination. Divyanubhuti exists to transform what was once only imagined into a living, breathing reality.
            </p>
          </div>
          <div className="mt-8 rounded-3xl bg-plum-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-plum-500">Our global vision</p>
            <p className="mt-2 text-plum-700">
              To build an international network of Divyanubhuti Experience Centres — each one an experience centre, a content distribution hub and a revenue-generating unit. Centralised content, decentralised global distribution.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {pillars.map((p) => (
              <span key={p} className="rounded-full border border-plum-200 bg-white px-4 py-1.5 text-sm font-medium text-plum-600">{p}</span>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink/50">The Panchatatva Foundation — every film is built on these five pillars.</p>
        </div>

        <ol className="relative space-y-8 border-l-2 border-dashed border-plum-200 pl-8 lg:mt-14">
          {journey.map((j, i) => (
            <li key={j.step} className="relative">
              <span className={`absolute -left-[45px] top-0 grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${i === journey.length - 1 ? "bg-saffron-500 text-white" : "bg-plum-500 text-white"}`}>{i + 1}</span>
              <p className="text-xs font-semibold uppercase tracking-wider text-saffron-600">{j.step}</p>
              <h3 className="mt-1 text-xl font-semibold text-plum-700">{j.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/65">{j.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Footprint map */}
      <section className="relative overflow-hidden bg-plum-800 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(236,98,35,0.2),transparent_50%)]" aria-hidden />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead dark eyebrow="Active stations" title="Already running. Already proven." lede={`${site.stats.centres} centres live in ${site.stats.states} states, with many more locations in progress across India.`} />
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {byState.map(({ s, n }) => (
                <li key={s} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm text-white/80">{s}</span>
                  <span className="font-display text-lg font-semibold text-saffron-400">{n}</span>
                </li>
              ))}
            </ul>
            <Link href="/experiences#locator" className="btn-primary mt-8">Find a Centre Near You</Link>
          </div>
          <IndiaMap />
        </div>
      </section>

      {/* Products */}
      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="What we build" title="Three ways to step inside a story" />
          <ArrowLink href="/experiences">All experiences</ArrowLink>
        </div>
        <div className="mt-12"><ProductPillars /></div>
      </section>

      {/* Social proof */}
      <section className="bg-sand py-24">
        <div className="wrap">
          <SectionHead center eyebrow="Trusted by" title="Tourism boards, temples and well-known brands" />
        </div>
        <div className="mt-12"><LogoWall /></div>
        <div className="wrap mt-20 grid grid-cols-1 gap-14">
          <div>
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-2xl font-semibold text-plum-700">Voices of devotion & wonder</h3>
              <ArrowLink href="/experiences#reviews">More visitor stories</ArrowLink>
            </div>
            <div className="mt-6"><Testimonials items={visitorTestimonials.slice(0, 3)} kind="visitor" /></div>
          </div>
          <div>
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-2xl font-semibold text-plum-700">What our partners say</h3>
              <ArrowLink href="/franchise#partner-stories">Partner stories</ArrowLink>
            </div>
            <div className="mt-6"><Testimonials items={partnerTestimonials.slice(0, 3)} kind="partner" /></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring Divyanubhuti to your city"
        body="Franchise models from ₹2 Lakh, joint ventures, location partnerships and custom projects."
        primary={{ href: "/franchise", label: "Partner With Us" }}
        secondary={{ href: "/sectors", label: "See sector benchmarks" }}
      />
    </>
  );
}
