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

/** Heritage divider: a small lotus between two gold rules. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400" />
      <svg width="34" height="20" viewBox="0 0 34 20" className="text-gold-400">
        <path d="M17 2c3 4 3 9 0 14-3-5-3-10 0-14Z" fill="currentColor" />
        <path d="M17 16c-3-4-8-6-13-5 2 4 7 6 13 5Zm0 0c3-4 8-6 13-5-2 4-7 6-13 5Z" fill="currentColor" opacity=".7" />
        <circle cx="17" cy="18.5" r="1.3" fill="#EC6223" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400" />
    </div>
  );
}

/** Photo / render slot: shows the image when supplied, otherwise a labelled placeholder on the given gradient. */
export function MediaSlot({ src, alt, label, theme = "from-plum-700 via-plum-500 to-saffron-500", className = "", children }: { src?: string | null; alt: string; label: string; theme?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${theme} ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      ) : (
        <>
          <div className="mandala absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-70" aria-hidden />
          <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur" title="Placeholder — to be supplied before launch">
            [{label}]
          </span>
        </>
      )}
      {children}
    </div>
  );
}
