import Image from "next/image";
import Link from "next/link";
import { Box, CalendarClock, Camera, Check, Glasses, Projector, Sparkles } from "lucide-react";
import { centrePhotos, clients, productPillars, upcoming, type Show, type Testimonial } from "@/content/catalog";
import { EmptyTestimonials, MediaSlot, Tbd } from "./ui";
import { VideoButton } from "./VideoGallery";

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
      {!show.image && show.signature && (
        <span className="absolute left-4 top-12 rounded-md border border-dashed border-white/50 px-1.5 py-0.5 text-[10px] font-medium text-white/80" title="Placeholder — to be supplied before launch">[3D render]</span>
      )}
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

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/** Client & partner wall: official logo alongside the name (brief §6). Monogram until the logo file is supplied. */
export function LogoWall({ dark }: { dark?: boolean }) {
  const list = [...clients, ...clients, ...clients];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
        {[...list, ...list].map((c, i) => (
          <div
            key={i}
            className={`flex h-20 items-center gap-3 rounded-2xl border px-6 ${dark ? "border-white/10 bg-white/5 text-white/80" : "border-plum-100 bg-white text-plum-600"}`}
          >
            {c.logo ? (
              <Image src={c.logo} alt={`${c.name} logo`} width={96} height={48} className="max-h-11 w-auto object-contain" />
            ) : (
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-dashed border-saffron-400 bg-saffron-50 font-brand text-sm font-bold text-saffron-700" title="Official logo to be added">
                {initials(c.name)}
              </span>
            )}
            <span className="whitespace-nowrap font-brand text-base font-semibold tracking-tight">{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials({ items, kind }: { items: Testimonial[]; kind: "visitor" | "partner" }) {
  if (!items.length) return <EmptyTestimonials kind={kind} />;
  return (
    <div className="swipe-row">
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

const productIcons = { "vr-centers": Glasses, domes: Box, rooms: Projector } as const;

/** Product walkthrough (brief §3): real photo, demo video and "how it looks in real life" for each product. */
export function ProductShowcase() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {productPillars.map((p) => {
        const I = productIcons[p.id as keyof typeof productIcons];
        return (
          <article key={p.id} id={`walkthrough-${p.id}`} className="card flex scroll-mt-24 flex-col overflow-hidden">
            <MediaSlot src={p.image} alt={`Divyanubhuti ${p.title}`} label={`${p.title} photo`} className="aspect-[16/10]">
              <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-white/90 text-plum-600"><I size={22} /></span>
            </MediaSlot>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-saffron-600">{p.kicker}</p>
              <h3 className="mt-1 text-2xl font-semibold text-plum-700">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.body}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-plum-500">How it looks in real life</p>
              <ul className="mt-2 space-y-2 text-sm text-ink/75">
                {p.walkthrough.map((w) => <li key={w} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-saffron-500" />{w}</li>)}
              </ul>
              <div className="mt-auto pt-6">
                {p.video ? <VideoButton title={`${p.title} demo`} url={p.video} label="Watch the demo" /> : <span className="text-sm text-ink/55">Demo video: <Tbd>{p.title} demo video</Tbd></span>}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** Real photographs of existing centres (brief §2). Six labelled slots until photos are supplied. */
export function CentrePhotoGallery() {
  if (centrePhotos.length) {
    return (
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {centrePhotos.map((p, i) => (
          <figure key={p.src} className={`overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <MediaSlot src={p.src} alt={p.caption} label="" className="aspect-square h-full" />
            <figcaption className="sr-only">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  const slots = ["Jaisalmer Fort centre", "Kuldhara centre", "Gadisar Lake centre", "Lucknow 7D Dome", "Snow Park, Bengaluru", "Khatu Shyam Mandir centre"];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {slots.map((s, i) => (
        <MediaSlot key={s} alt="" label={`Photo: ${s}`} className={`rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}>
          <Camera className="absolute right-4 top-4 text-white/60" size={20} />
        </MediaSlot>
      ))}
    </div>
  );
}

/** Upcoming projects & new content (brief §11). */
export function UpcomingList({ dark, hideProducts }: { dark?: boolean; hideProducts?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {upcoming.filter((u) => !(hideProducts && u.kind === "New product")).map((u) => (
        <article key={u.title} className={`flex flex-col rounded-3xl p-6 ${dark ? "border border-white/10 bg-white/5" : "card"}`}>
          <span className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${u.kind === "Project" ? "bg-gold-400/20 text-gold-600" : "bg-saffron-500/15 text-saffron-600"} ${dark ? "!text-gold-300" : ""}`}>
            <Sparkles size={12} /> {u.kind}
          </span>
          <h3 className={`mt-4 text-xl font-semibold ${dark ? "text-white" : "text-plum-700"}`}>{u.title}</h3>
          <p className={`mt-2 flex-1 text-sm leading-relaxed ${dark ? "text-white/65" : "text-ink/65"}`}>{u.body}</p>
          <p className={`mt-4 flex items-center gap-2 text-sm ${dark ? "text-white/55" : "text-ink/55"}`}><CalendarClock size={15} /> {u.when ?? <Tbd>Launch timeline</Tbd>}</p>
        </article>
      ))}
    </div>
  );
}
