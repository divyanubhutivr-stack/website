import Link from "next/link";
import type { ReactNode } from "react";

/** Visible placeholder for content the client still has to supply. */
export function Tbd({ children }: { children: ReactNode }) {
  return (
    <span className="tbd" title="Placeholder — to be supplied before launch">
      [{children}]
    </span>
  );
}

/** Renders a value, or a Tbd placeholder when it's null. */
export function Val({ v, label, href }: { v: string | null | undefined; label: string; href?: (v: string) => string }) {
  if (!v) return <Tbd>{label}</Tbd>;
  return href ? <a className="underline-offset-4 hover:underline" href={href(v)}>{v}</a> : <>{v}</>;
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  center,
  dark,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${dark ? "!text-saffron-400" : ""}`}>{eyebrow}</p>}
      <h2 className={`h-section mt-3 ${dark ? "!text-white" : ""}`}>{title}</h2>
      {lede && <p className={`lede mt-4 ${dark ? "!text-white/70" : ""}`}>{lede}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lede, children }: { eyebrow: string; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-plum-800 text-white">
      <div className="mandala absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full opacity-70" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(236,98,35,0.28),transparent_55%)]" aria-hidden />
      <div className="wrap relative py-20 sm:py-24">
        <p className="eyebrow !text-saffron-400">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-5xl">{title}</h1>
        {lede && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{lede}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-saffron-600 ${className}`}>
      {children}
      <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
    </Link>
  );
}

export function EmptyTestimonials({ kind }: { kind: "visitor" | "partner" }) {
  return (
    <div className="swipe-row">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-3xl border-2 border-dashed border-plum-200 bg-white/60 p-6">
          <div className="flex gap-1 text-saffron-300" aria-hidden>{"★★★★★"}</div>
          <p className="mt-4 text-sm leading-relaxed text-ink/50">
            <Tbd>{kind === "visitor" ? "Verified visitor quote" : "Verified partner quote"}</Tbd>{" "}
            {kind === "visitor"
              ? "— name, city, show watched and rating, published with the visitor's consent."
              : "— franchisee or official's name, venue and results, published with their consent."}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-plum-100" />
            <div className="space-y-1.5">
              <div className="h-2.5 w-24 rounded bg-plum-100" />
              <div className="h-2 w-16 rounded bg-plum-50" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
