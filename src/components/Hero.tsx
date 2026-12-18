import Link from "next/link";
import { Landmark, Sparkles, Glasses } from "lucide-react";
import { offerings } from "@/content/catalog";
import { site } from "@/content/site";
import { Icon } from "./Icon";

const themes = [
  { label: "Spirituality", icon: Sparkles },
  { label: "Heritage", icon: Landmark },
  { label: "3D & Immersive Tech", icon: Glasses },
];


/** Full-viewport hero. Plays the 3D brand animation when `site.hero.video` is set; otherwise an animated brand composition. */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-108px)] items-center overflow-hidden bg-plum-900 text-white">
      {site.hero.video ? (
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src={site.hero.video}
          poster={site.hero.poster ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
      ) : (
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_75%_45%,rgba(236,98,35,0.35),transparent_60%),radial-gradient(ellipse_60%_80%_at_10%_90%,rgba(122,86,144,0.45),transparent_60%)]" />
          <div className="absolute right-[-12%] top-1/2 aspect-square w-[min(1100px,120vw)] -translate-y-1/2 lg:right-[-6%] lg:w-[860px]">
            <div className="mandala absolute inset-0 animate-slow-spin rounded-full opacity-90" />
            <div className="absolute inset-[12%] rounded-full border border-white/10" />
            <div className="absolute inset-[24%] rounded-full border border-saffron-400/25" />
            <div className="absolute inset-[36%] rounded-full border border-white/10" />
          </div>
          <div className="grain absolute inset-0 opacity-[0.06]" />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-plum-900 via-plum-900/80 to-transparent" aria-hidden />

      <div className="wrap grid items-center gap-8 py-10 sm:gap-10 sm:py-20 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <ul className="flex flex-wrap gap-2" aria-label="What we stand for">
            {themes.map((t) => (
              <li key={t.label} className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300 backdrop-blur">
                <t.icon size={13} /> {t.label}
              </li>
            ))}
          </ul>
          <h1 className="mt-5 text-[2rem] font-bold leading-[1.1] sm:mt-6 sm:text-5xl lg:text-[3.5rem]">
            Turning imagination into reality — <span className="text-saffron-400">experiencing spiritual & historical heritage</span> like never before
          </h1>
          <p className="mt-6 hidden max-w-xl text-lg leading-relaxed text-white/75 sm:block">
            Pioneering a revolution in the experience industry through Virtual Reality, Immersive Domes and 3D Projection Visualization — bringing India&apos;s and the world&apos;s untold stories to life.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <Link href="/experiences" className="btn-primary !px-7 !py-3.5">Explore Our Experiences</Link>
            <Link href="/franchise" className="btn-ghost !px-7 !py-3.5 text-white">Partner & Franchise With Us</Link>
          </div>
        </div>

        {/* The four core offerings, recognisable on landing (brief §1) */}
        <ul className="grid grid-cols-2 gap-3" aria-label="Our offerings">
          {offerings.map((o, i) => (
            <li key={o.id}>
              <Link
                href={o.href}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-saffron-400/60 hover:bg-white/10 sm:p-5 [animation:modal-in_.6s_ease-out_both]"
                style={{ animationDelay: `${150 + i * 90}ms` }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-saffron-500 text-white transition group-hover:scale-110"><Icon name={o.icon} /></span>
                <span className="mt-4 font-display text-lg font-semibold leading-tight sm:text-xl">{o.title}</span>
                <span className="mt-1 text-xs leading-snug text-white/60 sm:text-sm">{o.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="temple-border absolute inset-x-0 bottom-0 opacity-60" aria-hidden />
      {!site.hero.video && (
        <span className="absolute bottom-5 right-4 rounded-md border border-dashed border-white/30 px-2 py-0.5 text-[10px] text-white/50" title="Placeholder — to be supplied before launch">
          [Hero showcase video with VFX & motion graphics]
        </span>
      )}
    </section>
  );
}
