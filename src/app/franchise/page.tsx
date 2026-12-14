import type { Metadata } from "next";
import Link from "next/link";
import { Check, Mail, Phone, ShieldCheck, Wrench, RefreshCw, Headset } from "lucide-react";
import { LogoWall, Testimonials } from "@/components/blocks";
import { PartnerForms } from "@/components/PartnerForms";
import { RoiCalculator } from "@/components/RoiCalculator";
import { PageHero, SectionHead, Val } from "@/components/ui";
import { franchiseKit, partnerTestimonials, partnershipModels, tiers } from "@/content/catalog";
import { site } from "@/content/site";
import { inr } from "@/lib/leads";

export const metadata: Metadata = {
  title: "Franchise & B2B Partnerships",
  description: "Open a Divyanubhuti VR Experience Centre from ₹2 Lakh. Franchise tiers, turnkey kit, ROI calculator, joint ventures, location partnerships and project tenders.",
};

const path = ["Find a busy place", "Get permission", "Pick your model", "Get kit & training", "Centre goes live"];

export default function FranchisePage() {
  return (
    <>
      <PageHero
        eyebrow="B2B & Franchise"
        title="Open a centre. We bring everything else."
        lede="Divyanubhuti grows with partners. You bring a busy location — we bring films, technology, brand, training and in-house hardware service."
      >
        <Link href="#models" className="btn-primary">See franchise models</Link>
        <Link href="#apply" className="btn-ghost text-white">Apply now</Link>
      </PageHero>

      <section className="border-b border-plum-100 bg-white py-12">
        <p className="wrap text-center text-xs font-semibold uppercase tracking-[0.18em] text-plum-500">Esteemed clientele</p>
        <div className="mt-6"><LogoWall /></div>
      </section>

      {/* Tiers */}
      <section id="models" className="wrap scroll-mt-24 py-24">
        <SectionHead center eyebrow="VR centre franchise" title="Three transparent investment tiers" lede="Choose the package that fits your venue. Every tier includes the complete franchise kit." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {tiers.map((t) => (
            <article key={t.id} className={`relative flex flex-col rounded-[2rem] p-8 ${t.highlight ? "bg-plum-700 text-white shadow-2xl lg:-my-4 lg:py-12" : "card"}`}>
              {t.highlight && <span className="absolute -top-3 left-8 rounded-full bg-saffron-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Most chosen</span>}
              <p className={`text-sm font-semibold uppercase tracking-wider ${t.highlight ? "text-saffron-400" : "text-saffron-600"}`}>{t.name}</p>
              <p className="mt-3 font-display text-5xl font-bold">{inr(t.price)}</p>
              <p className={`text-sm ${t.highlight ? "text-white/60" : "text-ink/50"}`}>Total investment</p>
              <div className={`mt-7 grid grid-cols-2 gap-3 rounded-2xl p-4 ${t.highlight ? "bg-white/10" : "bg-plum-50"}`}>
                <div><p className="font-display text-3xl font-bold">{t.headsets}</p><p className={`text-xs ${t.highlight ? "text-white/60" : "text-ink/55"}`}>Meta VR headsets</p></div>
                <div><p className="font-display text-3xl font-bold">{t.chairs}</p><p className={`text-xs ${t.highlight ? "text-white/60" : "text-ink/55"}`}>360° moving chairs</p></div>
              </div>
              <p className={`mt-6 text-sm leading-relaxed ${t.highlight ? "text-white/75" : "text-ink/65"}`}><b className={t.highlight ? "text-white" : "text-plum-700"}>Ideal for:</b> {t.fit}</p>
              <ul className={`mt-6 space-y-2 text-sm ${t.highlight ? "text-white/80" : "text-ink/70"}`}>
                {[`${t.chairs} visitors watch at once`, "Complete franchise kit", "2 years free VR service", "Ready-to-run shows"].map((x) => (
                  <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-saffron-500" />{x}</li>
                ))}
              </ul>
              <Link href="#apply-franchise" className={`mt-auto pt-8 ${t.highlight ? "" : ""}`}>
                <span className={`${t.highlight ? "btn-primary" : "btn-outline"} w-full`}>Apply for {t.name}</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/55">A transparent, nominal royalty applies to support continuous content updates, software licensing and brand marketing.</p>

        <ol className="mx-auto mt-16 grid max-w-4xl gap-3 sm:grid-cols-5">
          {path.map((p, i) => (
            <li key={p} className="relative flex items-center gap-4 rounded-2xl bg-sand px-5 py-3 sm:block sm:p-4 sm:text-center">
              <span className="font-display text-2xl font-bold text-saffron-500">{i + 1}</span>
              <p className="text-sm font-medium text-plum-700 sm:mt-1">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Kit */}
      <section id="kit" className="scroll-mt-24 bg-sand py-24">
        <div className="wrap">
          <SectionHead eyebrow="Turnkey franchise kit" title="A business-in-a-box, not just hardware" lede="Every partner gets the complete ecosystem to launch, run and grow a Divyanubhuti centre." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] bg-plum-100 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseKit.map((k, i) => (
              <div key={k.title} className="bg-white p-7">
                <p className="font-display text-sm font-bold text-saffron-500">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-semibold text-plum-700">{k.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{k.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI */}
      <section id="roi" className="wrap scroll-mt-24 py-24">
        <SectionHead eyebrow="ROI calculator" title="Estimate your monthly revenue and payback" lede="Adjust footfall and ticket price to see what a centre could earn." />
        <div className="mt-12"><RoiCalculator /></div>
      </section>

      {/* Zero hassle */}
      <section className="wrap pb-24">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            { icon: ShieldCheck, t: "Zero-hassle operations", b: "Central tech lab and content team manage the system end-to-end." },
            { icon: RefreshCw, t: "Auto-updating app", b: "Shows and software update themselves via our Meta store app." },
            { icon: Wrench, t: "In-house hardware service", b: "Our own Meta VR repair lab — no third-party delays." },
            { icon: Headset, t: "Live dashboard", b: "Track tickets, show counts and revenue in real time." },
          ].map((x) => (
            <div key={x.t} className="rounded-3xl border border-plum-100 p-6">
              <x.icon className="text-saffron-500" size={24} />
              <h3 className="mt-4 font-semibold text-plum-700">{x.t}</h3>
              <p className="mt-1.5 text-sm text-ink/60">{x.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other models */}
      <section className="bg-plum-800 py-24 text-white">
        <div className="wrap">
          <SectionHead dark eyebrow="Beyond franchise" title="Projects, joint ventures & location partners" />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {partnershipModels.map((m) => (
              <article key={m.id} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-7">
                <h3 className="text-xl font-semibold">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{m.body}</p>
                {"rule" in m && <p className="mt-4 rounded-xl bg-saffron-500/15 px-3 py-2 text-sm font-medium text-saffron-200">{m.rule}</p>}
                <p className="mt-6 text-xs text-white/45">Routes to: {m.team}</p>
                <Link href={`#apply-${m.category}`} className="btn-primary mt-4 self-start">{m.cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partner testimonials */}
      <section id="partner-stories" className="wrap scroll-mt-24 py-24">
        <SectionHead eyebrow="Partner stories" title="Franchisees and officials on working with us" />
        <div className="mt-10"><Testimonials items={partnerTestimonials} kind="partner" /></div>
        <div className="mt-10 rounded-3xl bg-plum-50 p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-plum-500">Gujarat master franchise</p>
          <p className="mt-2 text-lg font-semibold text-plum-700">Savani Heritage Pvt. Ltd.</p>
          <p className="mt-1 text-ink/70">800+ temple & heritage restoration projects delivered. Together we are planning 20+ immersive stations across Gujarat.</p>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="scroll-mt-24 bg-sand py-24">
        <span id="apply-franchise" className="block scroll-mt-24" />
        <span id="apply-tender" className="block scroll-mt-24" />
        <span id="apply-jv" className="block scroll-mt-24" />
        <span id="apply-location" className="block scroll-mt-24" />
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionHead eyebrow="Apply" title="Start the conversation" lede="Pick the partnership that fits. Your application goes straight to the right team." />
            <div className="mt-8 space-y-3 rounded-3xl bg-white p-6 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-plum-500">Direct B2B line</p>
              <p className="flex gap-3"><Phone size={16} className="mt-0.5 text-saffron-500" /><Val v={site.contact.b2bPhone} label="B2B helpline" href={(v) => `tel:${v.replace(/\s/g, "")}`} /></p>
              <p className="flex gap-3"><Mail size={16} className="mt-0.5 text-saffron-500" /><Val v={site.contact.b2bEmail} label="Business email" href={(v) => `mailto:${v}`} /></p>
            </div>
          </div>
          <PartnerForms />
        </div>
      </section>
    </>
  );
}
