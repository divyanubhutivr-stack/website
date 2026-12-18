import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { FlowSteps } from "@/components/FlowSteps";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, SectionHead, Tbd } from "@/components/ui";
import { baseContactFields } from "@/lib/fields";

export const metadata: Metadata = {
  title: "Distribution Ship",
  description: "Become a Divyanubhuti distribution partner: bring immersive spiritual and heritage experiences to venues across your region, instead of running a single franchise.",
};

const compare = [
  { row: "You run a centre yourself", franchise: true, dist: false },
  { row: "You bring Divyanubhuti to many venues in a region", franchise: false, dist: true },
  { row: "Divyanubhuti content, apps & brand kit", franchise: true, dist: true },
  { row: "In-house hardware service", franchise: true, dist: true },
  { row: "Must follow Divyanubhuti SOPs & brand rules", franchise: true, dist: true },
];

const process = [
  { icon: "Send", title: "Apply", body: "Tell us your region, network and business background." },
  { icon: "ClipboardCheck", title: "Regional assessment", body: "We review the region's venues, footfall and potential with you." },
  { icon: "FilePen", title: "Distribution agreement", body: "Region, targets and terms are agreed in writing." },
  { icon: "GraduationCap", title: "Onboarding", body: "Training on products, sales, installation coordination and SOPs." },
  { icon: "Network", title: "Build the network", body: "You sign venues; Divyanubhuti delivers setups and content." },
];

const terms: { t: string; b: React.ReactNode }[] = [
  { t: "Region", b: <>A defined distribution region, agreed in writing. Size and exclusivity: <Tbd>region & exclusivity terms</Tbd></> },
  { t: "Investment", b: <>Distribution partner investment: <Tbd>investment amount</Tbd></> },
  { t: "Earnings", b: <>Margin or commission on venues signed in the region: <Tbd>commission structure</Tbd></> },
  { t: "Targets", b: <>Minimum venues per year to keep the region: <Tbd>annual targets</Tbd></> },
  { t: "Standards", b: <>Every venue in the network follows Divyanubhuti&apos;s designing, operating and content-running SOPs, and the brand hierarchy.</> },
  { t: "Support", b: <>Divyanubhuti supplies content, hardware, apps, the brand kit, training and in-house hardware service.</> },
];

export default function DistributionPage() {
  return (
    <>
      <PageHero
        eyebrow="Distribution ship"
        title="Grow a region, not just a centre."
        lede="For partners who would rather take a distribution ship than a single franchise: bring Divyanubhuti experiences to temples, malls, tourism sites and more across your region."
      >
        <Link href="#apply" className="btn-primary">Apply for distribution</Link>
        <Link href="/franchise" className="btn-ghost text-white">Compare with franchise</Link>
      </PageHero>

      <section className="wrap py-24">
        <SectionHead eyebrow="Franchise vs distribution" title="Which model fits you?" />
        <div className="card mt-10 overflow-x-auto p-2">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-plum-100 text-ink/60">
                <th className="px-4 py-3 font-medium"></th>
                <th className="px-4 py-3 font-medium">Franchise</th>
                <th className="px-4 py-3 font-semibold text-plum-700">Distribution ship</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-50">
              {compare.map((c) => (
                <tr key={c.row}>
                  <td className="px-4 py-3 text-ink/80">{c.row}</td>
                  {[c.franchise, c.dist].map((v, i) => (
                    <td key={i} className="px-4 py-3">{v ? <Check size={18} className="text-saffron-500" aria-label="Yes" /> : <Minus size={18} className="text-ink/25" aria-label="No" />}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="wrap">
          <SectionHead eyebrow="The process" title="How a distribution ship works" />
          <div className="mt-10"><FlowSteps steps={process} /></div>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead eyebrow="Basic terms" title="What a distribution agreement covers" lede="A summary for transparency. The signed distribution agreement is the binding document." />
        <dl className="mt-10 grid gap-4 md:grid-cols-2">
          {terms.map((x) => (
            <div key={x.t} className="rounded-3xl bg-white p-6 ring-1 ring-plum-100">
              <dt className="font-semibold text-plum-700">{x.t}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/65">{x.b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="apply" className="scroll-mt-24 bg-plum-50/60 py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Apply" title="Apply for a distribution ship" lede="Your application goes to our Franchise Sales team, with a reference ID." />
          <div className="card p-6 sm:p-8">
            <LeadForm
              category="distribution"
              submitLabel="Apply for distribution"
              fields={[
                ...baseContactFields,
                { name: "region", label: "Region you want to cover", required: true, span: 2 },
                { name: "business", label: "Current business / network" },
                { name: "venues", label: "Venues you could approach", type: "number", min: 0 },
                { name: "message", label: "Tell us about your plans", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
