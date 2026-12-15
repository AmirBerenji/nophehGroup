"use client";
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ChevronLeft, ChevronRight, ArrowLeft, Expand, ArrowUpRight } from "lucide-react";
import { GalleryImage } from "../models/galleryimage";

interface ImageMasonryGalleryProps {
  images: GalleryImage[];
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
}

const BATCH = 12;

const galleries = [
  { label: "Product", href: "/photography/product" },
  { label: "Property", href: "/photography/property" },
  { label: "Events", href: "/photography/event" },
];

/** 2 columns on phones, 3 on tablets, 4 on desktops. */
function useColumns() {
  const [cols, setCols] = useState(2);
  useEffect(() => {
    const set = () => setCols(window.innerWidth >= 1280 ? 4 : window.innerWidth >= 768 ? 3 : 2);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  return cols;
}

/** One photo: reserves its real aspect ratio, shows a blurred preview, lazy-loads, reveals on scroll. */
function Tile({
  image,
  index,
  priority,
  onOpen,
}: {
  image: GalleryImage;
  index: number;
  priority: boolean;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -4% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Open photo ${index + 1}: ${image.alt}`}
      data-variant="up"
      style={{ transitionDelay: `${(index % 3) * 90}ms`, aspectRatio: `${image.width} / ${image.height}` }}
      className="fx-reveal group relative block w-full overflow-hidden rounded-xl bg-white/5 text-left ring-1 ring-white/10 sm:rounded-2xl"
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="glass absolute bottom-2.5 right-2.5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full text-white opacity-0 transition-[transform,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <Expand className="h-4 w-4" />
      </span>
    </button>
  );
}

const ImageMasonryGallery: React.FC<ImageMasonryGalleryProps> = ({
  images,
  title = "",
  subtitle,
  backHref,
  backLabel = "Back",
  children,
}) => {
  const pathname = usePathname();
  const cols = useColumns();
  const [shown, setShown] = useState(BATCH);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sentinel = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const signature = images.map((i) => i.src).join("|");
  useEffect(() => setShown(BATCH), [signature]);

  const visible = images.slice(0, shown);
  const done = shown >= images.length;

  // Load the next batch shortly before the end of the grid scrolls into view
  useEffect(() => {
    const el = sentinel.current;
    if (!el || done) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setShown((n) => Math.min(n + BATCH, images.length));
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [done, shown, images.length]);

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
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex, prev, next, close]);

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
    <div className="relative min-h-screen overflow-hidden px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
      <div className="relative mx-auto max-w-7xl">
        {/* Top row: back link + switcher between the three galleries */}
        <div className="fx-rise !flex flex-wrap items-center justify-between gap-4">
          {backHref && (
            <Link
              href={backHref}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#4fd0ee]"
            >
              <ArrowLeft className="h-4 w-4" />
              {backLabel}
            </Link>
          )}
          <nav aria-label="Photography galleries" className="glass flex items-center gap-1 rounded-full p-1">
            {galleries.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                aria-current={pathname === g.href ? "page" : undefined}
                className={`min-h-10 rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color] duration-300 ${
                  pathname === g.href ? "bg-white text-[#04141c]" : "text-slate-200 hover:bg-white/10"
                }`}
              >
                {g.label}
              </Link>
            ))}
          </nav>
        </div>

        {title && (
          <div className="mb-10 mt-8 sm:mb-14 sm:mt-10">
            <h1 className="text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              {title.split(" ").map((w, i) => (
                <span key={i} className="fx-rise mr-[0.25em]" style={{ animationDelay: `${150 + i * 100}ms` }}>
                  {w}
                </span>
              ))}
            </h1>
            <div className="fx-rule is-visible mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] to-[#fc8500]" />
            <div className="fx-rise !flex mt-5 flex-wrap items-center gap-3" style={{ animationDelay: "600ms" }}>
              {subtitle && <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p>}
              <span className="glass rounded-full px-3.5 py-1.5 text-sm font-semibold tabular-nums text-white">
                {images.length} photo{images.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        )}

        {children}

        {/* Balanced masonry */}
        <div key={signature} className="flex items-start gap-3 sm:gap-4">
          {columns.map((col, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
              {col.map((i) => (
                <Tile
                  key={visible[i].src}
                  image={visible[i]}
                  index={i}
                  priority={i < 4}
                  onOpen={() => setSelectedIndex(i)}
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
              onClick={() => setShown((n) => Math.min(n + BATCH, images.length))}
              className="glass glass-hover min-h-12 rounded-full px-7 py-3 text-sm font-semibold text-white"
            >
              Showing {shown} of {images.length} · Load More
            </button>
          ) : (
            <div className="glass w-full max-w-2xl rounded-3xl p-6 sm:p-8">
              <p className="text-sm font-medium uppercase tracking-widest text-[#4fd0ee]">
                All {images.length} photos
              </p>
              <p className="mt-2 text-xl font-bold text-white sm:text-2xl">Want a shoot like this for your brand?</p>
              <Link
                href="/#contactus"
                className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#fc8500] px-7 py-3 font-semibold text-[#04141c] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#ffa133] active:scale-[0.98]"
              >
                Book a Shoot
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {current && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fx-lightbox fixed inset-0 z-[10001] flex touch-pan-y items-center justify-center overscroll-contain bg-[#020c12]/95 p-3 backdrop-blur-md sm:p-4"
          onClick={close}
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            const t = touch.current;
            touch.current = null;
            if (!t) return;
            const dx = e.changedTouches[0].clientX - t.x;
            const dy = e.changedTouches[0].clientY - t.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
            else if (dy > 90) close();
          }}
        >
          <button ref={closeRef} onClick={close} className={`${btn} right-3 top-3 sm:right-4 sm:top-4`} aria-label="Close gallery">
            <X size={24} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className={`${btn} bottom-5 left-5 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2`}
            aria-label="Previous image"
          >
            <ChevronLeft size={26} />
          </button>

          <div className="flex max-h-[86vh] max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="fx-lightbox-img max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl sm:rounded-2xl"
            />
            <p className="mt-4 text-sm tabular-nums text-slate-300">
              {selectedIndex + 1} / {images.length}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className={`${btn} bottom-5 right-5 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2`}
            aria-label="Next image"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageMasonryGallery;
