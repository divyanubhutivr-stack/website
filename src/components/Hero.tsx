import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const orbit = ["VR Headsets", "Immersive Domes", "3D Rooms", "Projection Mapping", "Experience Centres", "Multi-Projection Sites"];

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
            <div className="absolute inset-0 hidden animate-slow-spin [animation-duration:90s] lg:block">
              {orbit.map((o, i) => {
                const a = (i / orbit.length) * Math.PI * 2;
                return (
                  <span
                    key={o}
                    className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/60 backdrop-blur"
                    style={{ left: `${(50 + 38 * Math.cos(a)).toFixed(2)}%`, top: `${(50 + 38 * Math.sin(a)).toFixed(2)}%` }}
                  >
                    {o}
                  </span>
                );
              })}
            </div>
            <div className="absolute left-1/2 top-1/2 hidden w-[30%] -translate-x-1/2 -translate-y-1/2 animate-float lg:block">
              <div className="absolute inset-[-30%] rounded-full bg-saffron-500/30 blur-3xl" />
              <div className="relative rounded-[28%] bg-white p-[12%] shadow-[0_30px_80px_-20px_rgba(236,98,35,0.6)]">
                <Image src="/brand/logo-mark.png" alt="" width={400} height={302} priority className="h-auto w-full" />
              </div>
            </div>
          </div>
          <div className="grain absolute inset-0 opacity-[0.06]" />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-plum-900 via-plum-900/80 to-transparent" aria-hidden />

      <div className="wrap py-20">
        <div className="max-w-2xl">
          <p className="eyebrow !text-saffron-400">Spiritual & Heritage Re-conservation</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
            Turning imagination into reality — <span className="text-saffron-400">experiencing spiritual & historical heritage</span> like never before
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Pioneering a revolution in the experience industry through Virtual Reality, Immersive Domes and 3D Projection Visualization — bringing India&apos;s and the world&apos;s untold stories to life.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/experiences" className="btn-primary !px-7 !py-3.5">Explore Our Experiences</Link>
            <Link href="/franchise" className="btn-ghost !px-7 !py-3.5 text-white">Partner & Franchise With Us</Link>
          </div>
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {[
              [`${site.stats.centres}`, "Centres live"],
              [`${site.stats.states}`, "States"],
              [site.stats.showLibrary, "Original shows"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-bold sm:text-4xl">{n}</dd>
                <dd className="mt-1 text-xs uppercase tracking-wider text-white/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
