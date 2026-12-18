import Link from "next/link";
import { ArrowRight, Compass, Eye, Target } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { IndiaMap } from "@/components/IndiaMap";
import { CtaBand, LogoWall, ProductPillars, ShowCard, UpcomingList } from "@/components/blocks";
import { ArrowLink, Ornament, SectionHead } from "@/components/ui";
import { foundation, newProducts, shows } from "@/content/catalog";
import { centers, states } from "@/content/centers";
import { site } from "@/content/site";

/** Clickable pathways to the dedicated second pages (brief §11: homepage stays a summary). */
const pathways = [
  { href: "/franchise", icon: "Handshake", title: "Franchise plans", body: "₹2L, ₹3L and ₹5L plans: tap a plan to see everything included." },
  { href: "/start-a-centre", icon: "MapPin", title: "Start a centre", body: "The step-by-step journey from application to opening day." },
  { href: "/sectors", icon: "Landmark", title: "Sector guides", body: "Tourism, temples, railways, malls, food chains and snow cities." },
  { href: "/collaboration", icon: "FileText", title: "Collaboration & tenders", body: "Content, project and tender partnerships for institutions." },
  { href: "/distribution", icon: "Network", title: "Distribution ship", body: "Bring Divyanubhuti to venues across your region." },
  { href: "/service-center", icon: "Wrench", title: "VR Service Centers", body: "Our in-house Meta VR repair and maintenance lab." },
  { href: "/policies", icon: "ShieldCheck", title: "SOPs & agreements", body: "Content scope, brand rules and agreement basics." },
  { href: "/about", icon: "Sparkles", title: "Our story", body: "Vision, goal, mission and the journey so far." },
];

const vgm = [
  { icon: Eye, title: "Vision", body: foundation.vision, href: "/about#vision" },
  { icon: Target, title: "Goal", body: foundation.goal, href: "/about#goal" },
  { icon: Compass, title: "Mission", body: foundation.mission, href: "/about#mission" },
];

export default function Home() {
  const byState = states.map((s) => ({ s, n: centers.filter((c) => c.state === s).length })).sort((a, b) => b.n - a.n);

  return (
    <>
      <Hero />

      {/* About summary */}
      <section className="wrap py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Ornament />
          <h2 className="h-section mt-5">We make people see what they could only imagine.</h2>
          <p className="lede mt-5">
            Divyanubhuti re-conserves spiritual and historical heritage through research and immersive technology — so sacred places and untold stories can be experienced by anyone, anywhere.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {vgm.map((v) => (
            <Link key={v.title} href={v.href} className="card group p-7 transition hover:-translate-y-1 hover:border-saffron-200">
              <v.icon className="text-saffron-500" size={26} />
              <h3 className="mt-4 text-2xl font-bold text-plum-700">{v.title}</h3>
              <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-ink/65">{v.body}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-saffron-600">Read more <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Signature darshans */}
      <section className="bg-sand py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Signature darshans" title="Stand where the legends happened" />
            <ArrowLink href="/experiences#shows">All 40+ shows</ArrowLink>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shows.filter((s) => s.signature).map((s) => <ShowCard key={s.slug} show={s} />)}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Designed & delivered in-house" title="VR setups, VR domes and 3D rooms" />
          <ArrowLink href="/experiences#products">See how each looks</ArrowLink>
        </div>
        <div className="mt-12"><ProductPillars /></div>
      </section>

      {/* New products */}
      <section className="relative overflow-hidden bg-plum-900 py-24 text-white">
        <div className="mandala absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full opacity-50" aria-hidden />
        <div className="wrap relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead dark eyebrow="New from Divyanubhuti" title="Three new ways to experience the sacred" />
            <Link href="/new-products" className="text-sm font-semibold text-saffron-400 hover:underline">See all new products →</Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {newProducts.map((p) => (
              <Link key={p.id} href={`/new-products#${p.id}`} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-saffron-400/50">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={`${p.name} concept`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                  <span className="absolute left-3 top-3 rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-plum-900">New</span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="text-sm text-saffron-400">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{p.tagline}</p>
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/55">{p.stats.map((s) => <span key={s.label}><b className="text-gold-300">{s.value}</b> {s.label}</span>)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footprint map */}
      <section className="relative overflow-hidden bg-plum-800 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(236,98,35,0.2),transparent_50%)]" aria-hidden />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead dark eyebrow="Experience centres" title="Already running. Already proven." lede={`${site.stats.centres} centres live in ${site.stats.states} states, with many more locations in progress across India.`} />
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {byState.map(({ s, n }) => (
                <li key={s} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm text-white/80">{s}</span>
                  <span className="font-display text-lg font-semibold text-saffron-400">{n}</span>
                </li>
              ))}
            </ul>
            <Link href="/experiences#locator" className="btn-primary mt-8">See all centre locations</Link>
          </div>
          <IndiaMap />
        </div>
      </section>

      {/* Pathways */}
      <section className="wrap py-24">
        <SectionHead center eyebrow="Explore further" title="Find what you're looking for" />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {pathways.map((p) => (
            <Link key={p.href} href={p.href} className="card group flex flex-col p-5 transition hover:-translate-y-1 hover:border-saffron-200 sm:p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-plum-500 text-white transition group-hover:bg-saffron-500"><Icon name={p.icon} size={20} /></span>
              <h3 className="mt-4 font-semibold leading-snug text-plum-700 sm:text-lg">{p.title}</h3>
              <p className="mt-1 hidden text-sm leading-relaxed text-ink/60 sm:block">{p.body}</p>
              <span className="mt-auto pt-3 text-saffron-500"><ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Upcoming */}
      <section className="bg-plum-900 py-24 text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead dark eyebrow="Coming next" title="Upcoming projects & new content" />
            <Link href="/experiences#upcoming" className="text-sm font-semibold text-saffron-400 hover:underline">More on what&apos;s next →</Link>
          </div>
          <div className="mt-10"><UpcomingList dark hideProducts /></div>
        </div>
      </section>

      {/* Clientele */}
      <section className="bg-sand py-20">
        <div className="wrap">
          <SectionHead center eyebrow="Trusted by" title="Tourism boards, temples and well-known brands" />
        </div>
        <div className="mt-10"><LogoWall /></div>
        <p className="mt-8 text-center"><ArrowLink href="/experiences#reviews">Watch visitor stories</ArrowLink></p>
      </section>

      <CtaBand
        title="Bring Divyanubhuti to your city"
        body="Franchise plans from ₹2 Lakh, joint ventures, distribution, location partnerships and custom projects."
        primary={{ href: "/franchise", label: "Partner With Us" }}
        secondary={{ href: "/start-a-centre", label: "How to start a centre" }}
      />
    </>
  );
}
