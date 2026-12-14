import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { baseContactFields } from "@/lib/fields";
import { Socials } from "@/components/Socials";
import { PageHero, Tbd, Val } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach Divyanubhuti Technologies — helpline, email, corporate address and inquiry form.",
};

export default function ContactPage() {
  const c = site.contact;
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's talk." lede="Visitors, partners, institutions, media — we'd love to hear from you." />
      <section className="wrap grid gap-10 py-24 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          {[
            { icon: Phone, label: "Helpline", node: <Val v={c.phone} label="Helpline number" href={(v) => `tel:${v.replace(/\s/g, "")}`} /> },
            { icon: MessageCircle, label: "WhatsApp", node: <Val v={c.whatsapp} label="WhatsApp number" href={(v) => `https://wa.me/${v.replace(/\D/g, "")}`} /> },
            { icon: Mail, label: "Email", node: <Val v={c.email} label="Email address" href={(v) => `mailto:${v}`} /> },
            { icon: MapPin, label: "Corporate headquarters", node: <Val v={c.address} label="Full office address" /> },
          ].map((x) => (
            <div key={x.label} className="card flex gap-4 p-5">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-50 text-saffron-600"><x.icon size={20} /></div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-plum-500">{x.label}</p>
                <p className="mt-1 text-[15px]">{x.node}</p>
              </div>
            </div>
          ))}
          <div className="overflow-hidden rounded-3xl border border-plum-100">
            {c.mapEmbedUrl ? (
              <iframe src={c.mapEmbedUrl} title="Divyanubhuti office on Google Maps" className="h-64 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <div className="grid h-64 place-items-center bg-plum-50 text-sm text-ink/50"><Tbd>Google Map embed</Tbd></div>
            )}
          </div>
          <div className="rounded-3xl bg-plum-800 p-6 text-white">
            <p className="text-sm font-semibold">Follow the journey</p>
            <p className="mt-1 text-sm text-white/60">Show trailers, behind-the-scenes 3D production and centre walkthroughs.</p>
            <Socials size={22} className="mt-4 text-white/80" />
          </div>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-plum-700">Send an inquiry</h2>
          <p className="mt-1 text-sm text-ink/60">We usually reply within one working day.</p>
          <div className="mt-6">
            <LeadForm
              category="general"
              submitLabel="Send message"
              fields={[
                ...baseContactFields,
                { name: "inquiry_type", label: "Inquiry type", type: "select", required: true, span: 2, options: ["Visitor", "Franchise", "Enterprise", "Technical Service", "Media"] },
                { name: "message", label: "Message", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
