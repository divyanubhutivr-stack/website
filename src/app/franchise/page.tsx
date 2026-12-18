import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ScrollText, ShieldCheck, Wrench, RefreshCw, Headset } from "lucide-react";
import { LogoWall, Testimonials } from "@/components/blocks";
import { PartnerForms } from "@/components/PartnerForms";
import { RoiCalculator } from "@/components/RoiCalculator";
import { FlowSteps } from "@/components/FlowSteps";
import { Icon } from "@/components/Icon";
import { TierCards } from "@/components/TierCards";
import { Ornament, PageHero, SectionHead, Val } from "@/components/ui";
import { franchiseKit, jvSteps, partnerTestimonials, partnershipModels, startSteps } from "@/content/catalog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Franchise & B2B Partnerships",
  description: "Open a Divyanubhuti VR Experience Centre from ₹2 Lakh. Franchise tiers, turnkey kit, ROI calculator, joint ventures, location partnerships and project tenders.",
};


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
        <TierCards />
        <p className="mt-8 text-center text-sm text-ink/55">Tap any plan to see its complete deliverables. A transparent, nominal royalty applies to support continuous content updates, software licensing and brand marketing.</p>

        <div className="mx-auto mt-16 max-w-5xl">
          <Ornament />
          <h3 className="mt-4 text-center text-2xl font-semibold text-plum-700">From enquiry to launch</h3>
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {startSteps.slice(0, 8).map((p, i) => (
              <li key={p.title} className="flex items-center gap-3 rounded-2xl bg-sand px-4 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-saffron-600"><Icon name={p.icon} size={18} /></span>
                <span className="text-sm font-medium leading-snug text-plum-700"><span className="text-saffron-600">{i + 1}.</span> {p.title}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <Link href="/start-a-centre" className="btn-plum">Full step-by-step guide <ArrowRight size={16} /></Link>
            <p className="flex items-center gap-2 text-sm text-ink/60"><ScrollText size={15} className="text-saffron-500" />Every centre must follow Divyanubhuti&apos;s designing, operating and content-running SOPs. <Link href="/policies" className="font-semibold text-saffron-600 hover:underline">Read the SOPs</Link></p>
          </div>
        </div>
      </section>

      {/* Kit */}
      <section id="kit" className="scroll-mt-24 bg-sand py-24">
        <div className="wrap">
          <SectionHead eyebrow="Turnkey franchise kit" title="A business-in-a-box, not just hardware" lede="Every partner gets the complete ecosystem to launch, run and grow a Divyanubhuti centre." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] bg-plum-100 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseKit.map((k, i) => (
              <div key={k.title} className="bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-saffron-50 text-saffron-600"><Icon name={k.icon} /></span>
                  <span className="font-display text-sm font-bold text-plum-200">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-plum-700">{k.title}</h3>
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
          <SectionHead dark eyebrow="Beyond franchise" title="Projects, joint ventures, location partners & distribution" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {partnershipModels.map((m) => (
              <article key={m.id} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-saffron-500 text-white"><Icon name={m.icon} /></span>
                <h3 className="mt-5 text-xl font-semibold">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{m.body}</p>
                {"rule" in m && <p className="mt-4 rounded-xl bg-saffron-500/15 px-3 py-2 text-sm font-medium text-saffron-200">{m.rule}</p>}
                <p className="mt-6 text-xs text-white/45">Routes to: {m.team}</p>
                <Link href={m.href} className="btn-primary mt-4 self-start">{m.cta}</Link>
              </article>
            ))}
          </div>

          <div id="how-jv-works" className="mt-20 scroll-mt-24">
            <SectionHead dark eyebrow="Joint ventures" title="How a joint venture works" lede="Five steps from commitment to shared revenue. Joint ventures need 5 or more locations committed together." />
            <div className="mt-10"><FlowSteps steps={jvSteps} dark /></div>
            <Link href="#apply-jv" className="btn-primary mt-8">Apply for a joint venture</Link>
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
