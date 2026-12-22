"use client";
import { useEffect } from "react";

/** The root layout sets <html lang="en">. While a localized page is mounted, switch lang and dir; restore on unmount. */
export default function SetLang({ lang, dir }: { lang: string; dir: "ltr" | "rtl" }) {
  useEffect(() => {
    const el = document.documentElement;
    const prev = { lang: el.lang, dir: el.dir };
    el.lang = lang;
    el.dir = dir;
    return () => {
      el.lang = prev.lang;
      el.dir = prev.dir;
    };
  }, [lang, dir]);
  return null;
}
