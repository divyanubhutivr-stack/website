import type { Metadata } from "next";
import { Briefcase, Clapperboard, Cpu, Megaphone, Users } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, SectionHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Divyanubhuti in operations, business development, content creation, VR tech & hardware service, and marketing.",
};

const depts = [
  { icon: Users, name: "Operations", b: "Centre management, field operations and guest experience." },
  { icon: Briefcase, name: "Business Development", b: "Franchise expansion, B2B partnerships and institutional sales." },
  { icon: Clapperboard, name: "Content Creation", b: "3D animation, VFX, script research, storytelling and visual design." },
  { icon: Cpu, name: "Tech, VR Development & Hardware Service", b: "Meta VR app development, CRM systems and in-house hardware repair." },
  { icon: Megaphone, name: "Marketing", b: "Digital campaigns, brand communications and local centre promotions." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Help the world experience its heritage." lede="We're scaling across India and beyond. If you love stories, technology or growing something meaningful, there's a place for you." />
      <section className="wrap py-24">
        <SectionHead eyebrow="Departments" title="Where you could fit" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {depts.map((d) => (
            <div key={d.name} className="card p-6">
              <d.icon className="text-saffron-500" size={24} />
              <h3 className="mt-4 font-semibold leading-snug text-plum-700">{d.name}</h3>
              <p className="mt-2 text-sm text-ink/60">{d.b}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-sand py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHead eyebrow="Apply" title="Send us your application" lede="Your application goes directly to our HR team. PDF or Word résumé, up to 4 MB." />
          <div className="card p-6 sm:p-8">
            <LeadForm
              category="careers"
              submitLabel="Submit application"
              successTitle="Application received"
              successBody="Thank you for applying. Our HR team reviews every application and will reach out if there's a fit."
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "phone", label: "Mobile number", type: "tel", required: true, placeholder: "+91" },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "city", label: "Current city", required: true },
                { name: "department", label: "Department", type: "select", required: true, options: depts.map((d) => d.name) },
                { name: "experience", label: "Years of experience", type: "number", min: 0, required: true },
                { name: "portfolio", label: "Portfolio / LinkedIn URL", type: "url", span: 2, placeholder: "https://" },
                { name: "resume", label: "Résumé", type: "file", required: true, accept: ".pdf,.doc,.docx", placeholder: "Upload PDF or DOCX (max 4 MB)" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
