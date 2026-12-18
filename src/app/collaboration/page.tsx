import type { Metadata } from "next";
import Link from "next/link";
import { Box, Building, Clapperboard, FileText, Landmark, Library, Projector, Glasses, Sparkles, Tent, TrainFront, University } from "lucide-react";
import { FlowSteps } from "@/components/FlowSteps";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, SectionHead } from "@/components/ui";
import { baseContactFields } from "@/lib/fields";

export const metadata: Metadata = {
  title: "Collaboration — Content, Project & Tender Basis",
  description: "Collaborate with Divyanubhuti on content, projects or tenders: VR installations, immersive domes, 3D rooms, projection mapping and custom 360° films for government, museums, temples and brands.",
};

const modes = [
  { icon: Clapperboard, title: "Content basis", body: "Co-create or license spiritual and heritage films: a temple's legend, a city's history or a museum story, produced by our research and studio team." },
  { icon: Building, title: "Project basis", body: "We design, build and deliver a complete immersive installation for your site, end to end, under a project contract." },
  { icon: FileText, title: "Tender basis", body: "We bid for and execute government and institutional tenders for immersive, heritage and tourism attractions." },
];

const tenderTypes = [
  { icon: Landmark, t: "State & central tourism departments" },
  { icon: University, t: "Museums & science centres" },
  { icon: Building, t: "Smart-city initiatives" },
  { icon: Sparkles, t: "Temple corridors & pilgrimage projects" },
  { icon: Tent, t: "Cultural festivals & melas" },
  { icon: TrainFront, t: "Railway & transit beautification" },
];

const deliverables = [
  { icon: Glasses, t: "VR experience installations", b: "Branded VR booths with motion chairs and Meta VR headsets." },
  { icon: Box, t: "Immersive domes", b: "Geodesic and projection domes manufactured in-house." },
  { icon: Projector, t: "3D immersive rooms", b: "Multi-wall projection environments for groups." },
  { icon: Landmark, t: "Architectural projection mapping", b: "Light-and-sound shows on temples, forts and monuments." },
  { icon: Clapperboard, t: "Custom 360° films", b: "Research-led films on a site's own history or legend." },
  { icon: Library, t: "Content licensing", b: "Shows from the 40+ library for your own venue or network." },
];

const process = [
  { icon: "Send", title: "Share the brief", body: "Send your project brief or tender / RFP reference." },
  { icon: "ClipboardCheck", title: "Site & scope review", body: "Our enterprise team studies the site and requirements." },
  { icon: "FileText", title: "Proposal or bid", body: "We submit a technical and commercial proposal." },
  { icon: "Hammer", title: "Build & produce", body: "Content, hardware and structures, all in-house." },
  { icon: "PartyPopper", title: "Handover & support", body: "Installation, training and ongoing service." },
];

export default function CollaborationPage() {
  return (
    <>
      <PageHero
        eyebrow="Collaboration"
        title="Content, projects & tenders."
        lede="For governments, museums, temple trusts, smart cities and brands that want an immersive heritage experience built for them, not a franchise."
      >
        <Link href="#enquire" className="btn-primary">Send a project brief</Link>
      </PageHero>

      <section className="wrap py-24">
        <SectionHead eyebrow="Three ways to collaborate" title="Choose how we work together" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {modes.map((m) => (
            <div key={m.title} className="card p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-plum-500 text-white"><m.icon size={22} /></span>
              <h3 className="mt-5 text-xl font-semibold text-plum-700">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow="Tenders we take on" title="Who we work with" />
            <ul className="mt-8 space-y-3">
              {tenderTypes.map((x) => (
                <li key={x.t} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-plum-100">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-saffron-600"><x.icon size={20} /></span>
                  <span className="font-medium text-plum-700">{x.t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Projects we deliver" title="What we can build for you" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {deliverables.map((d) => (
                <div key={d.t} className="rounded-3xl bg-white p-6 ring-1 ring-plum-100">
                  <d.icon className="text-saffron-500" size={24} />
                  <h3 className="mt-3 font-semibold text-plum-700">{d.t}</h3>
                  <p className="mt-1 text-sm text-ink/60">{d.b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead eyebrow="How it works" title="From brief to handover" />
        <div className="mt-10"><FlowSteps steps={process} /></div>
      </section>

      <section id="enquire" className="scroll-mt-24 bg-plum-50/60 py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Enquire" title="Tell us about your project" lede="Your brief goes straight to our Enterprise Projects team, with a reference ID." />
          <div className="card p-6 sm:p-8">
            <LeadForm
              category="tender"
              submitLabel="Send project brief"
              fields={[
                ...baseContactFields,
                { name: "collab_type", label: "Collaboration type", type: "select", required: true, options: ["Content basis", "Project basis", "Tender basis"] },
                { name: "org_type", label: "Organisation type", type: "select", required: true, options: ["Government tourism department", "Museum / science centre", "Smart city initiative", "Temple trust", "Corporate brand", "Other"] },
                { name: "solution", label: "Solution needed", type: "select", options: ["VR installation", "Immersive Dome", "3D Room", "Projection mapping", "Custom 360° film", "Content licensing", "Not sure yet"] },
                { name: "tender_ref", label: "Tender / RFP reference (if any)" },
                { name: "message", label: "Project brief", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
