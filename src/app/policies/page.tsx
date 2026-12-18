import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, BookOpen, Crown, FileText, Film, Layers, ScrollText, ShieldAlert } from "lucide-react";
import { Ornament, PageHero, SectionHead, Tbd } from "@/components/ui";

export const metadata: Metadata = {
  title: "SOPs, Policies & Agreement Basics",
  description: "Divyanubhuti's content and spiritual heritage scope, brand hierarchy and rules, operating SOPs and the basic points of every partnership agreement.",
};

const contentScope = [
  { icon: Film, title: "What we provide", body: "Original spiritual, mythological and historical shows from a 40+ library, festive editions and custom films for temples, cities and tourism bodies. All produced in-house." },
  { icon: BookOpen, title: "Research-led", body: "Every narrative is developed with historians, scholars and our research team, to keep scriptural and historical accuracy." },
  { icon: BadgeCheck, title: "Our role in spiritual heritage", body: "Divyanubhuti re-conserves sacred and historical heritage: making places and stories that are hard to reach visible to everyone, with full sanctity." },
  { icon: ShieldAlert, title: "Content ownership", body: "All shows remain Divyanubhuti's intellectual property. Partners screen them under licence through the official app and may not copy, edit or distribute them." },
];

const hierarchy = [
  { level: "1", title: "Divyanubhuti", body: "The master brand. Always leads, on every sign, screen and print." },
  { level: "2", title: "Product line", body: "VR Experience Centre · Immersive Dome · 3D Room — named exactly as Divyanubhuti specifies." },
  { level: "3", title: "Location", body: "The centre's place name, e.g. “Jaisalmer Fort”. Always after the brand and product line." },
  { level: "4", title: "Partner / venue", body: "A partner's or venue's own brand may appear only where Divyanubhuti approves, and never above level 1." },
];

const brandRules = [
  "Use only approved Divyanubhuti logos, colours, flex designs, uniforms, ID cards and menu cards.",
  "Never alter, recolour, stretch or combine the logo with other marks.",
  "All signage, social media and local advertising using the brand needs Divyanubhuti's approval before it goes live.",
  "Spiritual and historical themes are presented with full sanctity: no unapproved edits, music or commentary.",
  "Partners must follow the brand hierarchy and brand rules strictly. Breaches are handled under the agreement.",
];

const agreement: { title: string; body: React.ReactNode }[] = [
  { title: "Investment & what it covers", body: <>One-time investment of ₹2, ₹3 or ₹5 Lakh by plan, covering headsets, motion chairs, booth design, apps and the complete brand kit.</> },
  { title: "Royalty", body: <>A transparent, nominal royalty supports continuous content updates, software licensing and brand marketing: <Tbd>royalty %</Tbd>.</> },
  { title: "Content licence", body: <>Partners get the right to screen Divyanubhuti shows at the approved location only. Content stays Divyanubhuti&apos;s property.</> },
  { title: "SOP compliance", body: <>The centre must follow Divyanubhuti&apos;s designing, operating and content-running SOPs at all times.</> },
  { title: "Brand use", body: <>Brand use is limited to the approved location and must follow the brand hierarchy and rules above.</> },
  { title: "Hardware service", body: <>2 years of free VR service through Divyanubhuti&apos;s own Technical Service Center, with genuine spare parts.</> },
  { title: "Location & territory", body: <>The agreement covers one approved location. Territory rights: <Tbd>territory terms</Tbd>.</> },
  { title: "Term, renewal & exit", body: <>Agreement term: <Tbd>term</Tbd>. Renewal and termination: <Tbd>renewal & exit terms</Tbd>.</> },
];

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance & standards"
        title="SOPs, policies & agreement basics"
        lede="How Divyanubhuti protects the sanctity of its content and the strength of its brand, and the foundational points every partner agrees to. Read this before you apply."
      >
        <Link href="#agreement" className="btn-primary">Agreement basics</Link>
        <Link href="/guidelines" className="btn-ghost text-white">Centre guidelines</Link>
      </PageHero>

      <section id="content-scope" className="wrap scroll-mt-24 py-24">
        <SectionHead eyebrow="Content & spiritual heritage scope" title="What we provide, and why it matters" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {contentScope.map((c) => (
            <div key={c.title} className="card flex gap-5 p-7">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-saffron-50 text-saffron-600"><c.icon size={22} /></span>
              <div>
                <h3 className="text-lg font-semibold text-plum-700">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="brand" className="scroll-mt-24 bg-plum-800 py-24 text-white">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead dark eyebrow="Brand hierarchy" title="One order, everywhere" lede="Every sign, screen, uniform and post follows this order." />
            <ol className="mt-10 space-y-3">
              {hierarchy.map((h, i) => (
                <li key={h.level} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5" style={{ marginLeft: `${i * 18}px` }}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-bold ${i === 0 ? "bg-gold-400 text-plum-900" : "bg-white/10 text-gold-300"}`}>{i === 0 ? <Crown size={18} /> : h.level}</span>
                  <span>
                    <span className="block font-semibold">{h.title}</span>
                    <span className="mt-0.5 block text-sm text-white/65">{h.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionHead dark eyebrow="Brand rules" title="Followed strictly" />
            <ul className="mt-10 space-y-4">
              {brandRules.map((r) => <li key={r} className="flex gap-3 text-white/80"><Layers size={18} className="mt-0.5 shrink-0 text-saffron-400" />{r}</li>)}
            </ul>
            <p className="mt-8 rounded-2xl bg-saffron-500/15 p-5 text-sm text-saffron-100">The full brand book is shared with every partner on signing. <Tbd>Brand book</Tbd></p>
          </div>
        </div>
      </section>

      <section id="sops" className="wrap scroll-mt-24 py-24">
        <div className="text-center">
          <Ornament />
          <SectionHead center title="Designing, operating & content-running SOPs" lede="Every centre must follow all three, from day one." />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { t: "Designing", b: "Booth layout, structure, lighting, signage and branding follow Divyanubhuti's approved design for the footprint. No changes without approval." },
            { t: "Operating", b: "Sanitise headsets and chairs after every show, follow visitor age and safety checks, run to the posted show schedule and keep CCTV on during hours." },
            { t: "Content-running", b: "Screen only approved shows through the official app. Keep ambient sound respectful of the venue. Never edit, add to or re-record content." },
          ].map((x) => (
            <div key={x.t} className="card p-7">
              <ScrollText className="text-saffron-500" />
              <h3 className="mt-4 text-xl font-semibold text-plum-700">{x.t} SOP</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-ink/55">Detailed hygiene, safety and eligibility rules: <Link href="/guidelines" className="font-semibold text-saffron-600 hover:underline">Centre guidelines</Link></p>
      </section>

      <section id="agreement" className="scroll-mt-24 bg-sand py-24">
        <div className="wrap">
          <SectionHead eyebrow="Transparency upfront" title="Basic agreement points" lede="The foundational points covered in every Divyanubhuti partnership agreement." />
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {agreement.map((a, i) => (
              <li key={a.title} className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-plum-100">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-plum-500 font-bold text-white">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-plum-700">{a.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink/65">{a.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-start gap-2 text-sm text-ink/55"><FileText size={16} className="mt-0.5 shrink-0" />This is a summary for transparency, not the agreement itself. The signed partnership agreement is the binding document.</p>
          <Link href="/start-a-centre" className="btn-primary mt-8">How to start a centre</Link>
        </div>
      </section>
    </>
  );
}
