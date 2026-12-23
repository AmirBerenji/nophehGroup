"use client";
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ChevronLeft, ChevronRight, ArrowLeft, Expand } from "lucide-react";
import { GalleryImage } from "../models/galleryimage";
import { withLang, type SiteLang } from "../lib/lang";
import { GALLERY_UI, type GalleryUi } from "../content/photoui";

interface ImageMasonryGalleryProps {
  images: GalleryImage[];
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
  lang?: SiteLang;
}

const BATCH = 12;
/** Phones show fewer photos per step and load more only on request */
const BATCH_PHONE = 8;

const galleryLinks = (lang: SiteLang, ui: GalleryUi) => [
  { label: ui.galleries.product, href: withLang(lang, "/photography/product") },
  { label: ui.galleries.property, href: withLang(lang, "/photography/property") },
  { label: ui.galleries.event, href: withLang(lang, "/photography/event") },
];

/** 2 columns on phones (photos stay >= 170px wide), 3 on tablets, 4 on desktops. `phone` also drives smaller batches. */
function useColumns() {
  const [cols, setCols] = useState(2);
  const [phone, setPhone] = useState(true);
  useEffect(() => {
    const set = () => {
      setCols(window.innerWidth >= 1280 ? 4 : window.innerWidth >= 768 ? 3 : 2);
      setPhone(window.innerWidth < 640);
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  return { cols, phone };
}

/** One photo: reserves its real aspect ratio, shows a blurred preview, lazy-loads, reveals on scroll. */
function Tile({
  image,
  index,
  priority,
  onOpen,
  openLabel,
}: {
  image: GalleryImage;
  index: number;
  priority: boolean;
  onOpen: () => void;
  openLabel: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px 15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={openLabel}
      data-variant="up"
      style={{ transitionDelay: `${(index % 3) * 90}ms`, aspectRatio: `${image.width} / ${image.height}` }}
      className={`fx-reveal${visible ? " is-visible" : ""} group relative block w-full overflow-hidden rounded-xl bg-white/5 text-start ring-1 ring-white/10 sm:rounded-2xl`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        priority={priority}
        className="fx-settle h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 max-sm:hidden transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span aria-hidden="true" className="absolute inset-x-3 bottom-3 line-clamp-2 max-sm:hidden pe-10 text-start text-xs font-medium leading-snug text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        {image.caption ?? image.alt}
      </span>
      <span className="glass absolute bottom-2.5 end-2.5 flex h-9 w-9 max-sm:hidden translate-y-2 items-center justify-center rounded-full text-white opacity-0 transition-[transform,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <Expand className="h-4 w-4" aria-hidden />
      </span>
    </button>
  );
}

const ImageMasonryGallery: React.FC<ImageMasonryGalleryProps> = ({
  images,
  backHref,
  backLabel = "Back",
  children,
  lang = "en",
}) => {
  const ui = GALLERY_UI[lang];
  const rtl = lang === "fa";
  const galleries = galleryLinks(lang, ui);
  const pathname = usePathname();
  const { cols, phone } = useColumns();
  const batch = phone ? BATCH_PHONE : BATCH;
  const [pages, setPages] = useState(1);
  const shown = Math.min(pages * batch, images.length);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sentinel = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState({ scale: 1, x: 0, y: 0 });
  const pinch = useRef<{ d: number; scale: number } | null>(null);
  const pan = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const signature = images.map((i) => i.src).join("|");
  useEffect(() => setPages(1), [signature]);

  const visible = images.slice(0, shown);
  const done = shown >= images.length;

  // Larger screens load the next batch shortly before the end of the grid scrolls into view.
  // Phones use the "Load more" button only (no surprise jumps, easy to reach the footer).
  useEffect(() => {
    const el = sentinel.current;
    if (!el || done || phone) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setPages((n) => n + 1);
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [done, shown, phone]);

  // Balanced columns: each photo goes to the shortest column, so appending never reshuffles
  const columns = useMemo(() => {
    const out: number[][] = Array.from({ length: cols }, () => []);
    const heights = new Array(cols).fill(0);
    visible.forEach((img, i) => {
      let c = 0;
      for (let k = 1; k < cols; k++) if (heights[k] < heights[c] - 0.001) c = k;
      out[c].push(i);
      heights[c] += img.height / img.width;
    });
    return out;
  }, [visible, cols]);

  const close = useCallback(() => setSelectedIndex(null), []);
  const resetZoom = useCallback(() => setZoom({ scale: 1, x: 0, y: 0 }), []);
  useEffect(() => { resetZoom(); }, [selectedIndex, resetZoom]);
  const prev = useCallback(
    () => setSelectedIndex((i) => (i === null ? i : i > 0 ? i - 1 : images.length - 1)),
    [images.length]
  );
  const next = useCallback(
    () => setSelectedIndex((i) => (i === null ? i : i < images.length - 1 ? i + 1 : 0)),
    [images.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") (rtl ? next : prev)();
      if (e.key === "ArrowRight") (rtl ? prev : next)();
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        // focus trap: keep Tab inside the dialog
        const f = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!f || f.length === 0) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!dialogRef.current?.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex, prev, next, close, rtl]);

  // Focus handling + warm the neighbouring photos so arrows feel instant
  const isOpen = selectedIndex !== null;
  useEffect(() => {
    if (isOpen) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      closeRef.current?.focus();
    } else {
      lastFocus.current?.focus?.();
    }
  }, [isOpen]);
  useEffect(() => {
    if (selectedIndex === null) return;
    [selectedIndex + 1, selectedIndex - 1].forEach((i) => {
      const img = images[(i + images.length) % images.length];
      if (img) new window.Image().src = img.src;
    });
  }, [selectedIndex, images]);

  const current = selectedIndex !== null ? images[selectedIndex] : null;
  const btn =
    "glass absolute z-10 flex h-12 w-12 items-center justify-center rounded-full text-white transition-[transform,background-color] duration-300 hover:bg-white/20 active:scale-90";

  return (
    <div className="relative overflow-hidden px-3 pb-8 pt-2 sm:px-8">
      <div className="relative mx-auto max-w-7xl">
        {/* Top row: back link + switcher between the three galleries */}
        <div className="fx-rise !flex flex-wrap items-center justify-between gap-4">
          {backHref && (
            <Link
              href={backHref}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#4fd0ee]"
            >
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
              {backLabel}
            </Link>
          )}
          <nav aria-label={ui.navAria} className="glass flex items-center gap-1 rounded-full p-1">
            {galleries.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                aria-current={pathname === g.href ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color] duration-300 ${
                  pathname === g.href ? "bg-white text-[#04141c]" : "text-slate-200 hover:bg-white/10"
                }`}
              >
                {g.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mb-6">
          <span className="glass rounded-full px-3.5 py-1.5 text-sm font-semibold tabular-nums text-white">
            {ui.count(images.length)}
          </span>
        </p>

        {children}

        {/* Balanced masonry */}
        <div key={signature} className="flex items-start gap-2 sm:gap-4">
          {columns.map((col, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-4">
              {col.map((i) => (
                <Tile
                  key={visible[i].src}
                  image={visible[i]}
                  index={i}
                  priority={i < 4}
                  onOpen={() => setSelectedIndex(i)}
                  openLabel={ui.open(i + 1)}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Progress, then a closing call to action */}
        <div className="mt-12 flex flex-col items-center gap-4 text-center" aria-live="polite">
          {!done ? (
            <button
              ref={sentinel}
              type="button"
              onClick={() => setPages((n) => n + 1)}
              className="glass glass-hover min-h-12 w-full max-w-xs rounded-full px-7 py-3 text-base font-semibold text-white sm:w-auto sm:text-sm"
            >
              {ui.loadMore(shown, images.length)}
            </button>
          ) : null}
        </div>
      </div>

      {current && selectedIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.viewer}
          aria-describedby="lightbox-caption"
          className="fx-lightbox fixed inset-0 z-[10001] flex items-center justify-center overscroll-contain bg-[#020c12]/95 p-3 backdrop-blur-md sm:p-4"
          onClick={close}
          onTouchStart={(e) => {
            if (e.touches.length === 2) {
              const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
              pinch.current = { d, scale: zoom.scale };
              touch.current = null;
              return;
            }
            if (zoom.scale > 1) {
              pan.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, ox: zoom.x, oy: zoom.y };
              return;
            }
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchMove={(e) => {
            if (e.touches.length === 2 && pinch.current) {
              const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
              const scale = Math.min(4, Math.max(1, pinch.current.scale * (d / pinch.current.d)));
              setZoom((z) => (scale === 1 ? { scale, x: 0, y: 0 } : { ...z, scale }));
            } else if (e.touches.length === 1 && pan.current && zoom.scale > 1) {
              setZoom((z) => ({
                ...z,
                x: pan.current!.ox + (e.touches[0].clientX - pan.current!.x),
                y: pan.current!.oy + (e.touches[0].clientY - pan.current!.y),
              }));
            }
          }}
          onTouchEnd={(e) => {
            if (e.touches.length < 2) pinch.current = null;
            if (pan.current && e.touches.length === 0) pan.current = null;
            const t = touch.current;
            touch.current = null;
            if (!t || zoom.scale > 1 || e.changedTouches.length === 0) return;
            const dx = e.changedTouches[0].clientX - t.x;
            const dy = e.changedTouches[0].clientY - t.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) ((dx < 0) !== rtl ? next : prev)();
            else if (dy > 90) close();
          }}
        >
          <button ref={closeRef} onClick={close} className={`${btn} end-3 top-3 sm:end-4 sm:top-4`} aria-label={ui.close}>
            <X size={24} aria-hidden />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className={`${btn} bottom-5 start-5 sm:bottom-auto sm:start-6 sm:top-1/2 sm:-translate-y-1/2`}
            aria-label={ui.prev}
          >
            <ChevronLeft size={26} aria-hidden className="rtl:-scale-x-100" />
          </button>

          <div className="flex max-h-[86vh] max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              draggable={false}
              onDoubleClick={() => setZoom((z) => (z.scale > 1 ? { scale: 1, x: 0, y: 0 } : { scale: 2, x: 0, y: 0 }))}
              style={{ transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`, touchAction: "none" }}
              className="fx-lightbox-img max-h-[78vh] w-auto max-w-full select-none rounded-xl object-contain shadow-2xl sm:rounded-2xl"
            />
            <p id="lightbox-caption" className="mt-4 max-w-2xl text-center text-sm text-slate-200">{current.caption ?? current.alt}</p>
            <p className="mt-1 text-xs tabular-nums text-slate-400" aria-live="polite">{ui.photoOf(selectedIndex + 1, images.length)}</p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className={`${btn} bottom-5 end-5 sm:bottom-auto sm:end-6 sm:top-1/2 sm:-translate-y-1/2`}
            aria-label={ui.next}
          >
            <ChevronRight size={26} aria-hidden className="rtl:-scale-x-100" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageMasonryGallery;
