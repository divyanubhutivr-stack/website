import Image from "next/image";
import Link from "next/link";
import { Box, Glasses, Projector } from "lucide-react";
import { clients, productPillars, type Show, type Testimonial } from "@/content/catalog";
import { EmptyTestimonials } from "./ui";

export function ShowCard({ show }: { show: Show }) {
  return (
    <article className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl text-white">
      {show.image ? (
        <Image src={show.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-t ${show.theme} transition duration-700 group-hover:scale-105`} aria-hidden>
          <div className="mandala absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-80" />
          <div className="grain absolute inset-0 opacity-20 mix-blend-overlay" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden />
      {show.tag && (
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-plum-600">{show.tag}</span>
      )}
      <span className="absolute right-4 top-4 rounded-full border border-white/40 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">360° · VR</span>
      <div className="relative p-5">
        <h3 className="text-xl font-semibold leading-tight">{show.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{show.blurb}</p>
      </div>
    </article>
  );
}

const pillarIcons = { "vr-centers": Glasses, domes: Box, rooms: Projector } as const;

export function ProductPillars() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {productPillars.map((p, i) => {
        const Icon = pillarIcons[p.id as keyof typeof pillarIcons];
        return (
          <Link key={p.id} href={p.href} className="card group relative overflow-hidden p-7 transition hover:-translate-y-1 hover:border-saffron-200">
            <span className="absolute right-6 top-5 font-display text-6xl font-bold text-plum-50 transition group-hover:text-saffron-50">0{i + 1}</span>
            <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-plum-500 text-white transition group-hover:bg-saffron-500">
              <Icon size={26} />
            </div>
            <p className="relative mt-6 text-xs font-semibold uppercase tracking-wider text-saffron-600">{p.kicker}</p>
            <h3 className="relative mt-1 text-xl font-semibold text-plum-700">{p.title}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-ink/65">{p.body}</p>
            <p className="relative mt-6 text-sm font-semibold text-saffron-600">Explore <span className="inline-block transition group-hover:translate-x-1">→</span></p>
          </Link>
        );
      })}
    </div>
  );
}

export function LogoWall({ dark }: { dark?: boolean }) {
  const list = [...clients, ...clients, ...clients];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {[...list, ...list].map((c, i) => (
          <div
            key={i}
            className={`flex h-20 min-w-52 items-center justify-center rounded-2xl border px-8 ${dark ? "border-white/10 bg-white/5 text-white/80" : "border-plum-100 bg-white text-plum-600"}`}
          >
            {c.logo ? (
              <Image src={c.logo} alt={c.name} width={140} height={48} className="max-h-12 w-auto object-contain" />
            ) : (
              <span className="font-display text-lg font-semibold tracking-tight">{c.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials({ items, kind }: { items: Testimonial[]; kind: "visitor" | "partner" }) {
  if (!items.length) return <EmptyTestimonials kind={kind} />;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((t, i) => (
        <figure key={i} className="card flex flex-col p-6">
          {t.rating && <div className="text-saffron-500" aria-label={`${t.rating} out of 5`}>{"★".repeat(t.rating)}<span className="text-plum-100">{"★".repeat(5 - t.rating)}</span></div>}
          <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">“{t.quote}”</blockquote>
          <figcaption className="mt-6 border-t border-plum-50 pt-4">
            <p className="font-semibold text-plum-700">{t.name}</p>
            <p className="text-sm text-ink/55">{[t.role, t.city, t.show && `Watched: ${t.show}`].filter(Boolean).join(" · ")}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function CtaBand({ title, body, primary, secondary }: { title: string; body: string; primary: { href: string; label: string }; secondary?: { href: string; label: string } }) {
  return (
    <section className="wrap py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#4B2E5B,#2E1A38)] px-8 py-14 text-white sm:px-14">
        <div className="mandala absolute -right-32 -top-32 h-96 w-96 rounded-full" aria-hidden />
        <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-saffron-500/30 blur-3xl" aria-hidden />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
            <p className="mt-3 text-white/70">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={primary.href} className="btn-primary">{primary.label}</Link>
            {secondary && <Link href={secondary.href} className="btn-ghost text-white">{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
