import type { Metadata } from "next";
import Link from "next/link";
import { Armchair, BookOpenCheck, CalendarSync, Library, Sparkles, Ticket } from "lucide-react";
import { CenterLocator } from "@/components/CenterLocator";
import { CentrePhotoGallery, ProductShowcase, ShowCard, Testimonials, UpcomingList } from "@/components/blocks";
import { VideoGallery } from "@/components/VideoGallery";
import { LeadForm } from "@/components/LeadForm";
import { baseContactFields } from "@/lib/fields";
import { Ornament, PageHero, SectionHead } from "@/components/ui";
import { newProducts, shows, visitorTestimonials } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Experiences & Centre Locator",
  description: "VR Experience Centres with 40+ original spiritual and historical shows, Immersive Domes and 3D Projection Rooms. Find your nearest Divyanubhuti centre.",
};

const vrFeatures = [
  { icon: Library, title: "40+ show library", body: "An expanding library of original spiritual, mythological and historical VR experiences, produced in-house." },
  { icon: CalendarSync, title: "Fresh shows every season", body: "Each centre screens 3–4 flagship shows at a time, refreshed every 3–4 months and on Mahashivratri, Janmashtami, Navratri and Diwali." },
  { icon: Armchair, title: "Complete comfort", body: "Motion-synced 360° moving chairs, comfortable seating and sanitised Meta VR headsets — no travel fatigue." },
  { icon: Ticket, title: "Single shows & combos", body: "Flexible single-show tickets, plus multi-experience combo packages at a discount for families and groups." },
  { icon: BookOpenCheck, title: "Research you can trust", body: "Every narrative is developed with historians, scholars and our research team to preserve scriptural accuracy and sanctity." },
];

const steps = ["Arrive at a centre at a fort, temple or tourist spot", "Sit in a 360° rotating chair", "Put on a Meta VR headset", "See it in 360° — all around you", "Feel it, remember it, share it"];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Experiences"
        title="Stand where the legends happened."
        lede="Revered destinations and ancient wonders in a few minutes — with complete physical comfort. Choose a personal VR journey, a shared dome, or a headset-free 3D room."
      >
        <Link href="#locator" className="btn-primary">Find a centre near you</Link>
        <Link href="#shows" className="btn-ghost text-white">See the shows</Link>
      </PageHero>

      {/* Product showcase (brief §3) */}
      <section id="products" className="wrap scroll-mt-24 py-24">
        <SectionHead center eyebrow="Designed & delivered in-house" title="VR setups, VR domes and 3D rooms" lede="Divyanubhuti designs, builds and delivers every immersive setup itself. Here is how each one looks in real life." />
        <Ornament className="mt-6" />
        <div className="mt-12"><ProductShowcase /></div>
        <div className="mt-16 rounded-[2rem] bg-plum-800 p-6 text-white sm:p-10">
          <p className="eyebrow !text-gold-300">New · in development</p>
          <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">Three new formats are coming</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {newProducts.map((p) => (
              <Link key={p.id} href={`/new-products#${p.id}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-saffron-400/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="h-16 w-24 shrink-0 rounded-xl object-cover" loading="lazy" />
                <span>
                  <span className="block font-semibold">{p.name}</span>
                  <span className="block text-xs text-white/60">{p.subtitle}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-semibold text-plum-700">Demonstration videos</h3>
          <div className="mt-6"><VideoGallery kind="demo" /></div>
        </div>
      </section>

      {/* VR Experience Centres */}
      <section id="vr-centers" className="scroll-mt-24 bg-sand py-24">
        <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead eyebrow="Priority 01 · VR Experience Centres" title="A pilgrimage in a few minutes" lede="Our flagship format. Personal, motion-assisted VR journeys at forts, temples, malls and tourist spots." />
            <ol className="mt-10 space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-plum-100">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-saffron-500 font-display text-sm font-bold text-white">{i + 1}</span>
                  <span className="text-[15px] text-ink/80">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {vrFeatures.map((f, i) => (
              <div key={f.title} className={`card p-6 ${i === 0 ? "sm:col-span-2 bg-plum-700 !border-plum-700 text-white" : ""}`}>
                <f.icon size={24} className={i === 0 ? "text-saffron-400" : "text-saffron-500"} />
                <h3 className={`mt-4 text-lg font-semibold ${i === 0 ? "" : "text-plum-700"}`}>{f.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-white/70" : "text-ink/65"}`}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* Shows */}
      <section id="shows" className="scroll-mt-24 py-24">
        <div className="wrap">
          <SectionHead eyebrow="Signature darshans" title="Places people have never seen with their own eyes" lede="Underwater Dwarka, Kailash Mansarovar, Ramsetu and Govardhan Leela Darshan lead our 40+ show library. Screening line-ups vary by centre and season." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shows.filter((s) => s.signature).map((s) => <ShowCard key={s.slug} show={s} />)}
          </div>
          <h3 className="mt-16 text-2xl font-semibold text-plum-700">More from the library</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shows.filter((s) => !s.signature).map((s) => <ShowCard key={s.slug} show={s} />)}
            <div className="flex aspect-[4/5] flex-col justify-between rounded-3xl border-2 border-dashed border-plum-200 p-6">
              <Sparkles className="text-saffron-500" />
              <div>
                <p className="font-display text-4xl font-bold text-plum-600">33+</p>
                <p className="mt-2 text-sm text-ink/65">more spiritual, mythological and historical shows — plus local legends and lost heritage stories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locator */}
      <section id="locator" className="wrap scroll-mt-24 py-24">
        <SectionHead eyebrow="Center locator" title="Find your nearest centre" lede="Choose your state and city to see where Divyanubhuti centres are located." />
        <div className="mt-10"><CenterLocator /></div>
        <div className="mt-20">
          <h3 className="text-2xl font-semibold text-plum-700">Inside our centres</h3>
          <p className="mt-2 text-ink/60">Real photographs from Divyanubhuti Experience Centres.</p>
          <div className="mt-6"><CentrePhotoGallery /></div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-24 bg-plum-50/60 py-24">
        <div className="wrap">
          <SectionHead eyebrow="Voices of devotion & wonder" title="What visitors say after the headset comes off" />
          <h3 className="mt-10 text-xl font-semibold text-plum-700">Watch visitors experience it</h3>
          <div className="mt-5"><VideoGallery kind="experience" /></div>
          <h3 className="mt-12 text-xl font-semibold text-plum-700">Video testimonials</h3>
          <div className="mt-5"><VideoGallery kind="testimonial" /></div>
          <h3 className="mt-12 text-xl font-semibold text-plum-700">Visitor reviews</h3>
          <div className="mt-5"><Testimonials items={visitorTestimonials} kind="visitor" /></div>
        </div>
      </section>

      {/* Domes */}
      <section id="domes" className="wrap scroll-mt-24 grid items-center gap-12 py-24 lg:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_110%,#EC6223,#4B2E5B_55%,#160B1D)]">
          <svg viewBox="0 0 400 320" className="absolute inset-x-0 bottom-0 w-full" aria-hidden>
            <path d="M40 300 A160 160 0 0 1 360 300 Z" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
            {[...Array(7)].map((_, i) => <path key={i} d={`M200 140 L${40 + i * 53.3} 300`} stroke="rgba(255,255,255,.2)" />)}
            {[190, 230, 265].map((y, i) => <path key={y} d={`M${70 + i * 18 - 30} ${y + 20} Q200 ${y - 50} ${330 - i * 18 + 30} ${y + 20}`} fill="none" stroke="rgba(255,255,255,.2)" />)}
          </svg>
          <p className="absolute left-6 top-6 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">Gallery photos to be added</p>
        </div>
        <div>
          <SectionHead eyebrow="Priority 02 · Immersive Domes" title="360° theatres for shared wonder" lede="A grand-scale, shared 360-degree experience for tourism destinations, science centres, temple complexes and cultural festivals." />
          <ul className="mt-8 space-y-5">
            <li><p className="font-semibold text-plum-700">Complete in-house manufacturing</p><p className="mt-1 text-ink/65">Structural dome engineering, acoustic projection screens and calibrated multi-projector rigs — one team, end to end.</p></li>
            <li><p className="font-semibold text-plum-700">Custom 360° content production</p><p className="mt-1 text-ink/65">Our studio produces bespoke dome films for spiritual and historical storytelling.</p></li>
            <li><p className="font-semibold text-plum-700">Live example</p><p className="mt-1 text-ink/65">The Lucknow 7D Dome is part of our running network.</p></li>
          </ul>
          <Link href="/franchise#models" className="btn-plum mt-8">Enquire about a dome</Link>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="scroll-mt-24 bg-plum-800 py-24 text-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead dark eyebrow="Priority 03 · 3D Rooms & Projection Mapping" title="No headset. Whole walls come alive." lede="3D Immersive Rooms turn enclosed walls and floors into living historical realms for groups. Architectural Projection Mapping brings temples, forts and monuments to life with synchronised 3D visuals and spatial audio." />
            <Link href="/franchise#models" className="btn-primary mt-8">Discuss a project</Link>
          </div>
          <div className="grid grid-cols-3 gap-3" aria-hidden>
            {["from-saffron-500 to-plum-500", "from-plum-400 to-plum-700", "from-[#f3c27a] to-saffron-600", "from-plum-500 to-[#0f6b8a]", "from-saffron-400 to-[#6a2c8f]", "from-[#0f6b8a] to-plum-700"].map((g, i) => (
              <div key={i} className={`aspect-square rounded-2xl bg-gradient-to-br ${g} ${i % 2 ? "translate-y-6" : ""} opacity-90`} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming (brief §11) */}
      <section id="upcoming" className="scroll-mt-24 bg-sand py-24">
        <div className="wrap">
          <SectionHead eyebrow="Coming next" title="Upcoming projects & new content" lede="What's in the pipeline for visitors and partners." />
          <div className="mt-10"><UpcomingList /></div>
        </div>
      </section>

      {/* Custom film */}
      <section id="custom-film" className="wrap scroll-mt-24 grid gap-12 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead eyebrow="New · Custom stories" title="Your city's story, in 360°" lede="Bring us a local legend, temple history or a story unique to your city. Our research and production team turns it into an immersive film, shown at Divyanubhuti centres." />
          <p className="mt-6 text-sm text-ink/60">Good for: individuals · temple trusts · tourism & heritage bodies · local organisations</p>
        </div>
        <div className="card p-6 sm:p-8">
          <LeadForm
            category="custom_film"
            submitLabel="Share your story"
            fields={[...baseContactFields, { name: "org_type", label: "You are", type: "select", options: ["Individual", "Temple trust", "Tourism / heritage body", "Local organisation", "Other"], span: 2 }, { name: "message", label: "Tell us the story", type: "textarea", required: true }]}
          />
        </div>
      </section>
    </>
  );
}
