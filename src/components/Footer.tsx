import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, navMore, site } from "@/content/site";
import { Socials } from "./Socials";
import { Val } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum-900 pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-white/80 lg:pb-0">
      <div className="mandala absolute -bottom-60 -left-40 h-[520px] w-[520px] rounded-full opacity-60" aria-hidden />
      <div className="wrap relative grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-4">
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
            <Image src="/brand/logo-mark.png" alt="" width={48} height={36} />
            <span className="font-display text-lg font-bold"><span className="text-plum-500">Divy</span><span className="text-saffron-500">anubhuti</span></span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            A spiritual & heritage visualization company. Holy places and ancient stories, brought to life in VR, immersive domes and 3D projection.
          </p>
          <Socials className="mt-6 text-white/70" />
        </div>

        <div className="md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-saffron-400">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-saffron-400">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navMore.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}
            <li><Link href="/experiences#locator" className="hover:text-white">Find a centre</Link></li>
          </ul>
        </div>
        <div className="col-span-2 md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-saffron-400">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-saffron-400" /><Val v={site.contact.phone} label="Helpline number" href={(v) => `tel:${v.replace(/\s/g, "")}`} /></li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-saffron-400" /><Val v={site.contact.email} label="Email address" href={(v) => `mailto:${v}`} /></li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-saffron-400" /><Val v={site.contact.address} label="Corporate address" /></li>
          </ul>
          <Link href="/franchise" className="btn-primary mt-6">Partner With Us</Link>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col justify-between gap-2 py-5 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p className="italic">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
