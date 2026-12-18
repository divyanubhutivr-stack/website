import type { Metadata } from "next";
import Link from "next/link";
import { Armchair, Cpu, Gamepad2, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, SectionHead, Val } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "VR Service Centers — Meta VR Care",
  description: "In-house Meta Quest repair, diagnostics and AMC for franchise partners, businesses and individual VR owners. Book a service request online.",
};

const caps = [
  { icon: Cpu, t: "Meta VR headset servicing", b: "Chip-level diagnostics, lens and display calibration, battery and charging-port repair, strap/interface replacement and firmware/OS recovery across the Meta Quest series." },
  { icon: Gamepad2, t: "Controller & sensor calibration", b: "Tracking-sensor alignment, joystick drift repair and wireless pairing diagnostics." },
  { icon: Armchair, t: "Motion chair & projection rigs", b: "Actuator servicing, control-board diagnostics and preventive maintenance for moving chairs and dome/room projection rigs." },
  { icon: ShieldCheck, t: "AMC & rapid turnaround", b: "Annual maintenance contracts for institutions and multi-unit operators, with fast turnaround and genuine spare parts." },
];

export default function ServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Divyanubhuti VR Service Centers · Meta VR Care"
        title="Our own VR repair lab. Less downtime."
        lede="Divyanubhuti runs a dedicated in-house service center for Meta VR hardware — for our franchise partners, and for arcades, institutions and individual owners."
      >
        <Link href="#request" className="btn-primary">Book a repair</Link>
      </PageHero>

      <section className="wrap py-24">
        <SectionHead eyebrow="Capabilities" title="What we fix and maintain" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {caps.map((c) => (
            <div key={c.t} className="card flex gap-5 p-7">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-plum-500 text-white"><c.icon size={22} /></div>
              <div>
                <h3 className="text-lg font-semibold text-plum-700">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{c.b}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2 text-sm">
          {["Meta Quest 2", "Quest 3", "Quest 3S", "Quest Pro", "Controllers", "Moving chairs", "Projection rigs"].map((d) => (
            <span key={d} className="rounded-full bg-plum-50 px-4 py-1.5 font-medium text-plum-600">{d}</span>
          ))}
        </div>
      </section>

      <section id="request" className="scroll-mt-24 bg-plum-800 py-24 text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionHead dark eyebrow="Service request portal" title="Book a repair or inspection" lede="Every request gets a unique Service Request ID and goes straight to the service desk for diagnosis and a cost estimate." />
            <ol className="mt-8 space-y-3 text-sm text-white/75">
              {["Submit the form", "Get your Service Request ID", "Pickup / drop-off scheduled", "Diagnosis & estimate", "Repair & return"].map((s, i) => (
                <li key={s} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-saffron-500 text-xs font-bold text-white">{i + 1}</span>{s}</li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-white/60">Service desk email: <Val v={site.contact.serviceEmail} label="service email" href={(v) => `mailto:${v}`} /></p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <LeadForm
              dark
              category="service"
              submitLabel="Submit service request"
              successTitle="Service request received"
              successBody="Keep this Service Request ID for tracking. Our technicians will contact you with a diagnosis schedule and estimate."
              fields={[
                { name: "applicant_type", label: "Applicant type", type: "select", required: true, span: 2, options: ["Divyanubhuti Franchise Partner", "External Business", "Individual VR Owner"] },
                { name: "name", label: "Full name / organisation", required: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true, placeholder: "+91" },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "city", label: "City", required: true },
                { name: "logistics", label: "Pickup / drop preference", type: "select", options: ["Pickup from my location", "I will drop it off", "On-site visit (multi-unit)"] },
                { name: "device", label: "Device model", type: "select", required: true, options: ["Meta Quest 2", "Meta Quest 3", "Meta Quest 3S", "Meta Quest Pro", "Controller", "Moving chair", "Other"] },
                { name: "issue_category", label: "Issue category", type: "select", required: true, span: 2, options: ["Display / Lens", "Power / Charging", "Controller", "Software / Tracking", "Physical damage"] },
                { name: "issue", label: "Describe the issue", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
