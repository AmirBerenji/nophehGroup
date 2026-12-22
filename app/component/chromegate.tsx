"use client";
import { usePathname } from "next/navigation";
import TopMenu from "./topmenu";
import Footer from "./footer";
import ScrollEffects from "./motion/ScrollEffects";
import StickyCta from "./StickyCta";

/**
 * Wraps the main website's chrome (top navigation + footer).
 *
 * The `/am` route is a standalone advertising landing page and must NOT
 * show the main website's navigation or footer — it ships its own
 * self-contained header/footer instead. Every other route keeps the
 * exact same TopMenu + Footer it always had.
 */
export default function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStandaloneLanding = ["/am", "/hy", "/fa"].some((p) => pathname === p || pathname?.startsWith(p + "/"));

  if (isStandaloneLanding) {
    return (
      <>
        <ScrollEffects />
        {children}
      </>
    );
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="fx-ambient" aria-hidden><i /></div>
      <ScrollEffects />
      <TopMenu />
      <main id="main">{children}</main>
      <Footer />
      <StickyCta />
    </>
  );
}
