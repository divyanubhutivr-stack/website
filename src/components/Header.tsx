"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, Menu, X } from "lucide-react";
import { alerts, nav, navMore } from "@/content/site";
import { Socials } from "./Socials";

const SEEN_KEY = "dv_seen_alerts";

function readSeen(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
  } catch {
    return [];
  }
}

export function AlertBar() {
  const [hidden, setHidden] = useState(false);
  const latest = alerts[0];
  if (!latest || hidden) return null;
  return (
    <div className="relative bg-plum-700 text-white">
      <div className="wrap flex items-center justify-between gap-4 py-2 text-xs sm:text-[13px]">
        <p className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded-full bg-saffron-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">New</span>
          {latest.href ? (
            <Link href={latest.href} className="truncate hover:underline">{latest.title}</Link>
          ) : (
            <span className="truncate">{latest.title}</span>
          )}
        </p>
        <div className="flex shrink-0 items-center gap-4">
          <div className="hidden md:block"><Socials size={14} className="text-white/70" /></div>
          <button aria-label="Dismiss announcement" onClick={() => setHidden(true)} className="text-white/60 hover:text-white">
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setSeen(readSeen()), []);
  useEffect(() => {
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  const unread = alerts.filter((a) => !seen.includes(a.id)).length;

  const toggle = () => {
    setOpen((o) => !o);
    const all = alerts.map((a) => a.id);
    setSeen(all);
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(all));
    } catch {}
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={toggle}
        aria-label={`Notifications${unread ? `, ${unread} new` : ""}`}
        className="relative grid h-10 w-10 place-items-center rounded-full text-plum-600 transition hover:bg-plum-50"
      >
        <Bell size={19} />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-saffron-500 px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-50 w-80 overflow-hidden rounded-2xl border border-plum-100 bg-white shadow-2xl">
          <p className="border-b border-plum-50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-plum-500">New shows & festive specials</p>
          <ul className="max-h-80 divide-y divide-plum-50 overflow-auto">
            {alerts.map((a) => (
              <li key={a.id}>
                <Link href={a.href || "#"} onClick={() => setOpen(false)} className="block px-4 py-3 hover:bg-cream">
                  <p className="text-sm font-medium text-ink">{a.title}</p>
                  {a.body && <p className="mt-1 text-xs text-ink/60">{a.body}</p>}
                  <p className="mt-1 text-[11px] text-ink/40">{new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setMobile(false);
    setMore(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={`sticky top-0 z-40 border-b transition-all ${scrolled ? "border-plum-100 bg-cream/90 backdrop-blur-md" : "border-transparent bg-cream"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Divyanubhuti home">
          <Image src="/brand/logo-mark.png" alt="" width={52} height={39} priority />
          <span className="font-brand text-xl font-bold tracking-tight">
            <span className="text-plum-500">Divy</span>
            <span className="text-saffron-500">anubhuti</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition ${isActive(n.href) ? "bg-plum-50 text-plum-600" : "text-ink/70 hover:text-plum-600"}`}
            >
              {n.label}
            </Link>
          ))}
          <div className="relative" onMouseLeave={() => setMore(false)}>
            <button
              onClick={() => setMore((m) => !m)}
              onMouseEnter={() => setMore(true)}
              aria-expanded={more}
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${navMore.some((n) => isActive(n.href)) ? "bg-plum-50 text-plum-600" : "text-ink/70 hover:text-plum-600"}`}
            >
              More <ChevronDown size={15} className={`transition ${more ? "rotate-180" : ""}`} />
            </button>
            {more && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-64 overflow-hidden rounded-2xl border border-plum-100 bg-white py-2 shadow-xl">
                  {navMore.map((n) => (
                    <Link key={n.href} href={n.href} className="block px-4 py-2.5 text-sm text-ink/80 hover:bg-cream hover:text-plum-600">
                      {n.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <NotificationBell />
          <Link href="/franchise" className="btn-primary hidden !py-2.5 sm:inline-flex lg:hidden xl:inline-flex">
            Partner With Us
          </Link>
          <button className="grid h-10 w-10 place-items-center rounded-full text-plum-600 hover:bg-plum-50 lg:hidden" onClick={() => setMobile((m) => !m)} aria-label="Menu" aria-expanded={mobile}>
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="border-t border-plum-100 bg-cream lg:hidden">
          <nav className="wrap grid gap-1 py-4" aria-label="Mobile">
            {[{ href: "/", label: "Home" }, ...nav, ...navMore].map((n) => (
              <Link key={n.href} href={n.href} className={`rounded-xl px-4 py-3 text-base font-medium ${pathname === n.href ? "bg-plum-50 text-plum-600" : "text-ink/80"}`}>
                {n.label}
              </Link>
            ))}
            <Link href="/franchise" className="btn-primary mt-2">Partner With Us</Link>
            <div className="mt-4 px-4"><Socials className="text-plum-500" /></div>
          </nav>
        </div>
      )}
    </header>
  );
}
