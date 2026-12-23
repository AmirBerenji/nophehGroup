"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { SITE } from "../config/site";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { CHROME } from "../content/chrome";
import { englishPath, withLang, type SiteLang } from "../lib/lang";

const sections = ["home", "about", "service", "contactus"];
const servicePaths = ["/photography", "/webdesign", "/marketing"];

export default function TopMenu({ lang = "en" }: { lang?: SiteLang }) {
  const rawPathname = usePathname();
  const t = CHROME[lang];
  // Paths below are English paths; withLang() puts the language prefix on the links.
  const pathname = englishPath(rawPathname);
  const isHome = pathname === "/";
  const links = [
    { id: "home", label: t.nav.home, href: withLang(lang, "/#home") },
    { id: "about", label: t.nav.about, href: withLang(lang, "/#about") },
    { id: "service", label: t.nav.services, href: withLang(lang, "/#service") },
    { id: "pricing", label: t.nav.pricing, href: withLang(lang, "/pricing") },
    { id: "contactus", label: t.nav.contact, href: withLang(lang, "/#contactus") },
  ];
  /** Direct links to every service page, shown in the mobile menu */
  const serviceLinks = [
    { label: t.menuServices.photography, href: "/photography", sub: [
      { label: t.menuServices.product, href: "/photography/product" },
      { label: t.menuServices.property, href: "/photography/property" },
      { label: t.menuServices.event, href: "/photography/event" },
    ] },
    { label: t.menuServices.webdesign, href: "/webdesign", sub: [] },
    { label: t.menuServices.marketing, href: "/marketing", sub: [] },
  ];
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  // Which nav item is active: on the homepage follow the scroll, on service pages pick "Services"
  const active = isHome
    ? activeSection
    : servicePaths.some((p) => pathname?.startsWith(p))
    ? "service"
    : pathname === "/pricing"
    ? "pricing"
    : "";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY.current && y > 240);
      lastY.current = y;

      if (isHome) {
        let current = "home";
        for (const s of sections) {
          const el = document.getElementById(s);
          if (el && y >= el.offsetTop - 220) current = s;
        }
        setActiveSection(current);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => setOpen(false), [rawPathname]);

  // Mobile menu: lock page scroll, close on Escape, keep focus inside while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const items = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []).concat(toggleRef.current ? [toggleRef.current] : []);
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      } else if (e.key === "Tab") {
        const f = items();
        if (f.length === 0) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Sliding highlight behind the active link
  useLayoutEffect(() => {
    const measure = () => {
      const el = active ? itemRefs.current[active] : null;
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[9999] px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
      }`}
    >
      <nav
        aria-label={t.mainNav}
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 pl-5 backdrop-blur-xl transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 ${
          scrolled
            ? "border-white/15 bg-[#04141c]/75 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            : "border-white/10 bg-[#04141c]/35"
        }`}
      >
        <Link href={withLang(lang, "/#home")} aria-label={t.homeAria} className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center">
          <Image src="/assets/logo.png" alt="Nofeh Code Studio" width={49} height={36} sizes="49px" priority className="h-9 w-[49px]" />
        </Link>

        {/* Desktop links */}
        <ul className="relative hidden items-center gap-1 md:flex">
          {pill && (
            <span
              aria-hidden
              className="absolute inset-y-0 rounded-full bg-white/10 ring-1 ring-white/15 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ left: pill.left, width: pill.width }}
            />
          )}
          {links.map((l) => (
            <li key={l.id}>
              <Link
                href={l.href}
                ref={(el) => {
                  itemRefs.current[l.id] = el;
                }}
                className={`relative block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === l.id ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <LanguageSwitcher lang={lang} variant="desktop" />

        <button
          type="button"
          ref={toggleRef}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? t.closeMenu : t.openMenu}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role={open ? "dialog" : undefined}
        aria-label={t.siteMenu}
        inert={!open}
        className={`mx-auto mt-2 max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-[#04141c]/95 backdrop-blur-xl transition-[transform,opacity,max-height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "max-h-[calc(100dvh-5.5rem)] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="flex flex-col p-3">
          {links.map((l) => (
            <li key={l.id}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center rounded-2xl px-4 py-3 text-base font-medium ${
                  active === l.id ? "bg-white/10 text-white" : "text-slate-200"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 px-3 pb-2 pt-3">
          <p className="px-4 pb-1 text-xs font-semibold uppercase tracking-widest text-slate-400">{t.ourServices}</p>
          <ul>
            {serviceLinks.map((sv) => (
              <li key={sv.href}>
                <Link
                  href={withLang(lang, sv.href)}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === sv.href ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-2xl px-4 py-3 text-base font-semibold text-white"
                >
                  {sv.label}
                </Link>
                {sv.sub.length > 0 && (
                  <ul className="mb-1 ms-4 border-s border-white/15 ps-2">
                    {sv.sub.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={withLang(lang, sub.href)}
                          onClick={() => setOpen(false)}
                          className="flex min-h-11 items-center rounded-xl px-3 text-sm text-slate-300"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 border-t border-white/10 p-3">
          <Link
            href={withLang(lang, "/#contactus")}
            onClick={() => setOpen(false)}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#209EBB] px-6 py-3 text-base font-semibold text-white"
          >
            {t.consultation} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <a href={`tel:${SITE.phone.tel}`} className="glass flex min-h-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-white">
              <Phone className="h-4 w-4 text-[#4fd0ee]" aria-hidden /> {t.callUs}
            </a>
            <a href={`mailto:${SITE.email}`} className="glass flex min-h-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-white">
              <Mail className="h-4 w-4 text-[#4fd0ee]" aria-hidden /> {t.emailUs}
            </a>
          </div>
          <LanguageSwitcher lang={lang} variant="mobile" onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </header>
  );
}
