"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Handshake, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";

/**
 * Phone / tablet only: the site's main actions, always one thumb-tap away.
 * The Call button appears once `site.contact.phone` is filled in.
 */
export function MobileActionBar() {
  const pathname = usePathname();
  const phone = site.contact.phone;
  const onFranchise = pathname.startsWith("/franchise");

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-plum-100 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="wrap flex items-center gap-2 py-2.5">
        {phone && (
          <a href={`tel:${phone.replace(/\s/g, "")}`} aria-label={`Call ${phone}`} className="btn-outline !px-4 !py-3">
            <Phone size={16} />
          </a>
        )}
        <Link href="/experiences#locator" className="btn-outline flex-1 !px-3 !py-3">
          <MapPin size={16} /> Find a centre
        </Link>
        <Link href={onFranchise ? "#apply" : "/franchise"} className="btn-primary flex-1 !px-3 !py-3">
          <Handshake size={16} /> {onFranchise ? "Apply now" : "Partner with us"}
        </Link>
      </div>
    </nav>
  );
}
