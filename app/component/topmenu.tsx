"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const links = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "service", label: "Services", href: "/#service" },
  { id: "contactus", label: "Contact", href: "/#contactus" },
];
const sections = links.map((l) => l.id);
const servicePaths = ["/photography", "/webdesign", "/marketing"];

export default function TopMenu() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  // Which nav item is active: on the homepage follow the scroll, on service pages pick "Services"
  const active = isHome
    ? activeSection
    : servicePaths.some((p) => pathname?.startsWith(p))
    ? "service"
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

  useEffect(() => setOpen(false), [pathname]);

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
        aria-label="Main"
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 pl-5 backdrop-blur-xl transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 ${
          scrolled
            ? "border-white/15 bg-[#04141c]/75 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            : "border-white/10 bg-[#04141c]/35"
        }`}
      >
        <Link href="/#home" aria-label="Nofeh Code Studio home" className="shrink-0">
          <Image src="/assets/logo.png" alt="Nofeh Code Studio" width={40} height={40} className="h-9 w-auto" />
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
                className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === l.id ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#04141c]/90 backdrop-blur-xl transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "max-h-80 opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="flex flex-col p-3">
          {links.map((l, i) => (
            <li
              key={l.id}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              className={`transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
            >
              <Link
                href={l.href}
                className={`block rounded-2xl px-4 py-3 text-base font-medium ${
                  active === l.id ? "bg-white/10 text-white" : "text-slate-300"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
