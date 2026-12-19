"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const servicePaths = ["/webdesign", "/marketing", "/photography"];

/** Phone-only bottom bar on service pages. Appears after the hero, hides once the footer is in view. */
export default function StickyCta() {
  const pathname = usePathname();
  const isService = servicePaths.some((p) => pathname === p || pathname?.startsWith(p + "/"));
  const [pastHero, setPastHero] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    if (!isService) return;
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const footer = document.querySelector("footer");
    let io: IntersectionObserver | undefined;
    if (footer) {
      io = new IntersectionObserver(([e]) => setFooterInView(e.isIntersecting), { rootMargin: "0px 0px 80px 0px" });
      io.observe(footer);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [isService, pathname]);

  if (!isService) return null;
  const show = pastHero && !footerInView;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[9998] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      inert={!show}
    >
      <Link
        href="/#contactus"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#fc8500] px-6 py-3 text-base font-semibold text-[#04141c] shadow-[0_10px_30px_rgba(252,133,0,0.4)]"
      >
        Get a quote <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}
