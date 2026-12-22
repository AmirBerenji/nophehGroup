"use client";

import { useEffect } from "react";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

/** Maps a link to a GA4 event name. Returns null for links we do not track. */
function eventFor(href: string): string | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "phone_click";
  if (h.startsWith("mailto:")) return "email_click";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com/")) return "whatsapp_click";
  if (h.includes("t.me/")) return "telegram_click";
  return null;
}

/**
 * One delegated listener sends GA4 events for phone, email, WhatsApp and Telegram links,
 * and for any form submit. No personal data is sent: only the link target type and the page path.
 */
export default function TrackClicks() {
  useEffect(() => {
    const send = (name: string, params: Record<string, string>) => {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag === "function") gtag("event", name, { page_path: location.pathname, ...params });
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const name = eventFor(a.getAttribute("href") ?? "");
      if (name) send(name, { link_location: a.closest("footer") ? "footer" : a.closest("header") ? "header" : "page" });
    };
    const onSubmit = (e: Event) => {
      const f = e.target as HTMLFormElement | null;
      send("form_submit", { form_id: f?.id || f?.getAttribute("name") || "form" });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);
  return null;
}
