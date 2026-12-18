import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, MapPin, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import { Icon } from "@/components/Icon";
import { Ornament, PageHero, SectionHead } from "@/components/ui";
import { chakras, newProducts, type NewProduct } from "@/content/catalog";

export const metadata: Metadata = {
  title: "New Products — Spiritual Dome, Immersive Darshan Room & AntarYatra",
  description: "Three new Divyanubhuti experiences in development: the Spiritual Dome, the Immersive Darshan Room and AntarYatra, the Chakra Dhyana Dome.",
};

function ConceptImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-plum-800 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/85 backdrop-blur">Concept visual</span>
    </div>
  );
}

function Product({ p, i }: { p: NewProduct; i: number }) {
  const dark = i % 2 === 1;
  const muted = dark ? "text-white/65" : "text-ink/65";
  const head = dark ? "text-white" : "text-plum-700";
  const card = dark ? "rounded-3xl border border-white/10 bg-white/5" : "card";

  return (
    <section id={p.id} className={`scroll-mt-24 py-24 ${dark ? "bg-plum-800 text-white" : i === 2 ? "bg-sand" : ""}`}>
      <div className="wrap">
        {/* Intro */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${dark ? "bg-gold-400/15 text-gold-300" : "bg-saffron-50 text-saffron-700"}`}>
              <Sparkles size={13} /> New · in development
            </p>
            <h2 className={`mt-5 text-4xl font-bold leading-tight sm:text-5xl ${head}`}>{p.name}</h2>
            <p className={`mt-2 font-display text-xl ${dark ? "text-saffron-400" : "text-saffron-600"}`}>{p.subtitle}</p>
            <p className={`mt-5 text-lg leading-relaxed ${muted}`}>{p.summary}</p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {p.stats.map((s) => (
                <div key={s.label} className={`p-4 ${card}`}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className={`font-display text-3xl font-bold sm:text-4xl ${dark ? "text-gold-300" : "text-plum-700"}`}>{s.value}</dd>
                  <dd className={`mt-1 text-xs leading-snug ${muted}`}>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ConceptImage src={p.image} alt={`${p.name} concept`} className="aspect-[16/10] rounded-[2rem] shadow-2xl" />
        </div>

        {/* Highlights */}
        <div className={`mt-14 grid gap-4 sm:grid-cols-2 ${p.highlights.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {p.highlights.map((h) => (
            <div key={h.title} className={`p-6 ${card}`}>
              <span className={`grid h-11 w-11 place-items-center rounded-2xl ${dark ? "bg-saffron-500 text-white" : "bg-saffron-50 text-saffron-600"}`}><Icon name={h.icon} /></span>
              <h3 className={`mt-4 text-lg font-semibold ${head}`}>{h.title}</h3>
              <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>{h.body}</p>
            </div>
          ))}
        </div>

        {/* Journeys / places */}
        {(p.journeys || p.places) && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {p.journeys && (
              <div>
                <h3 className={`text-sm font-semibold uppercase tracking-wider ${dark ? "text-gold-300" : "text-plum-500"}`}>Sacred journeys</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.journeys.map((j) => <li key={j} className={`rounded-full px-3.5 py-1.5 text-sm ${dark ? "border border-white/15 bg-white/5 text-white/85" : "border border-plum-100 bg-white text-plum-700"}`}>{j}</li>)}
                </ul>
              </div>
            )}
            {p.places && (
              <div>
                <h3 className={`text-sm font-semibold uppercase tracking-wider ${dark ? "text-gold-300" : "text-plum-500"}`}>Where it goes</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.places.map((j) => <li key={j} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm ${dark ? "border border-white/15 bg-white/5 text-white/85" : "border border-plum-100 bg-white text-plum-700"}`}><MapPin size={13} className="text-saffron-500" />{j}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Visitor flow */}
        <h3 className={`mt-14 text-2xl font-semibold ${head}`}>{p.flowTitle}</h3>
        <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex lg:gap-2">
          {p.flow.map((f, k) => (
            <li key={f.title} className="flex items-center gap-2 lg:flex-1">
              <div className={`h-full w-full p-4 ${card}`}>
                <span className={`font-display text-sm font-bold ${dark ? "text-saffron-400" : "text-saffron-600"}`}>{k + 1}</span>
                <p className={`mt-1 font-semibold leading-snug ${head}`}>{f.title}</p>
                <p className={`mt-0.5 text-xs leading-snug ${muted}`}>{f.body}</p>
              </div>
              {k < p.flow.length - 1 && <ChevronRight size={16} className={`hidden shrink-0 lg:block ${dark ? "text-saffron-400" : "text-saffron-500"}`} aria-hidden />}
            </li>
          ))}
        </ol>

        {/* Chakras (AntarYatra) */}
        {p.id === "antaryatra" && (
          <div className="mt-14">
            <h3 className={`text-2xl font-semibold ${head}`}>The seven chakras</h3>
            <p className={`mt-1 text-sm ${muted}`}>Bottom to top, spine to crown. The same simple formula, seven times.</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {chakras.map((c, k) => (
                <li key={c.name} className="rounded-3xl bg-white p-5 ring-1 ring-plum-100">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full font-bold text-white" style={{ background: `hsl(${150 - k * 14} 60% ${38 + k * 2}%)` }}>{k + 1}</span>
                    <span>
                      <span className="block font-semibold text-plum-700">{c.name}</span>
                      <span className="block text-xs text-ink/55">{c.place}</span>
                    </span>
                  </div>
                  <dl className="mt-4 space-y-1 text-sm text-ink/70">
                    <div className="flex gap-2"><dt className="w-11 shrink-0 font-semibold text-plum-500">See</dt><dd>{c.see}</dd></div>
                    <div className="flex gap-2"><dt className="w-11 shrink-0 font-semibold text-plum-500">Hear</dt><dd>{c.hear}</dd></div>
                    <div className="flex gap-2"><dt className="w-11 shrink-0 font-semibold text-plum-500">Do</dt><dd>{c.act}</dd></div>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* How it works + space */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className={`p-7 ${card}`}>
            <h3 className={`text-xl font-semibold ${head}`}>How it works</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {p.tech.map((t) => (
                <li key={t.title} className="flex gap-3">
                  <Check size={18} className="mt-0.5 shrink-0 text-saffron-500" />
                  <span><span className={`block font-semibold ${head}`}>{t.title}</span><span className={`text-sm ${muted}`}>{t.body}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`p-7 ${card}`}>
            <h3 className={`flex items-center gap-2 text-xl font-semibold ${head}`}><Ruler size={20} className="text-saffron-500" /> Space needed</h3>
            <dl className={`mt-5 divide-y ${dark ? "divide-white/10" : "divide-plum-50"}`}>
              {p.space.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className={muted}>{s.label}</dt>
                  <dd className={`text-right font-semibold ${head}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Gallery + notes */}
        <div className={`mt-6 grid gap-4 ${p.gallery.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {p.gallery.map((g) => (
            <figure key={g.src}>
              <ConceptImage src={g.src} alt={g.caption} className="aspect-[4/3] rounded-3xl" />
              <figcaption className={`mt-2 text-sm ${muted}`}>{g.caption}</figcaption>
            </figure>
          ))}
          <div className={`flex flex-col justify-center p-6 ${card}`}>
            <h3 className={`flex items-center gap-2 font-semibold ${head}`}><ShieldCheck size={18} className="text-saffron-500" /> Good to know</h3>
            <ul className="mt-3 space-y-2">
              {p.notes.map((n) => <li key={n} className={`flex gap-2 text-sm ${muted}`}><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />{n}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function NewProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="New from Divyanubhuti"
        title="Three new ways to experience the sacred."
        lede="A travelling dome for thirty, a darshan room for the whole family, and a guided meditation journey through the seven chakras. All three are in development and being tested with real visitors."
      >
        {newProducts.map((p) => <Link key={p.id} href={`#${p.id}`} className="btn-ghost text-white">{p.name}</Link>)}
      </PageHero>

      <section className="wrap py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {newProducts.map((p) => (
            <Link key={p.id} href={`#${p.id}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:border-saffron-200">
              <ConceptImage src={p.image} alt={p.name} className="aspect-[16/10]" />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-plum-700">{p.name}</h2>
                <p className="text-sm font-medium text-saffron-600">{p.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-saffron-600">Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {newProducts.map((p, i) => <Product key={p.id} p={p} i={i} />)}

      <section className="wrap py-24 text-center">
        <Ornament />
        <SectionHead center title="Interested in hosting one?" lede="Temples, schools, melas, hotels and existing centres can register interest. Our team will share details as each product moves to its pilot." />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn-primary">Register interest</Link>
          <Link href="/collaboration" className="btn-outline">Collaboration & tenders</Link>
        </div>
      </section>
    </>
  );
}
