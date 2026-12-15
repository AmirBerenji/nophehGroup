"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowLeft, Expand } from "lucide-react";
import { GalleryImage } from "../models/galleryimage";

interface ImageMasonryGalleryProps {
  images: GalleryImage[];
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
}

/** One masonry tile; owns its own observer so filtering never leaves tiles hidden. */
function Tile({ image, index, onOpen }: { image: GalleryImage; index: number; onOpen: () => void }) {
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
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Open ${image.alt || "photo"}`}
      data-variant="up"
      style={{ transitionDelay: `${(index % 4) * 110}ms` }}
      className="fx-reveal group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white/5 text-left ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#209EBB]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt || ""}
        loading="lazy"
        decoding="async"
        className="fx-settle h-auto w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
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

  const isOpen = selectedIndex !== null;
  useEffect(() => {
    if (isOpen) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      closeRef.current?.focus();
    } else {
      lastFocus.current?.focus?.();
    }
  }, [isOpen]);

  const current = selectedIndex !== null ? images[selectedIndex] : null;
  const btn =
    "absolute z-10 flex items-center justify-center glass rounded-full text-white transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:bg-white/20 active:scale-90";

  return (
    <div className="relative min-h-screen overflow-hidden px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#209EBB]/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-[#fc8500]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {backHref && (
          <Link
            href={backHref}
            className="fx-rise !inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-[#209EBB]"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
        )}

        {title && (
          <div className={backHref ? "mt-6 mb-12" : "mb-12"}>
            <h1 className="text-4xl font-bold text-white sm:text-6xl">
              {title.split(" ").map((w, i) => (
                <span key={i} className="fx-rise mr-[0.25em]" style={{ animationDelay: `${150 + i * 100}ms` }}>
                  {w}
                </span>
              ))}
            </h1>
            <div className="fx-rule is-visible mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] to-[#fc8500]" />
            {subtitle && (
              <p className="fx-rise !block mt-5 max-w-2xl text-lg leading-relaxed text-slate-300" style={{ animationDelay: "600ms" }}>
                {subtitle}
              </p>
            )}
            <p className="fx-rise !block mt-3 text-sm text-slate-500" style={{ animationDelay: "750ms" }}>
              {images.length} photo{images.length === 1 ? "" : "s"}
            </p>
          </div>
        )}

        {children}

        {/* key forces fresh tiles (and observers) when the filter changes */}
        <div key={images.map((i) => i.src).join("|")} className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {images.map((image, index) => (
            <Tile key={image.src} image={image} index={index} onOpen={() => setSelectedIndex(index)} />
          ))}
        </div>
      </div>

      {current && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fx-lightbox overscroll-contain fixed inset-0 z-[10001] flex items-center justify-center bg-[#020c12]/95 p-4 backdrop-blur-md"
          onClick={close}
        >
          <button ref={closeRef} onClick={close} className={`${btn} right-4 top-4 h-12 w-12`} aria-label="Close gallery">
            <X size={24} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className={`${btn} left-3 h-12 w-12 sm:left-6`}
            aria-label="Previous image"
          >
            <ChevronLeft size={26} />
          </button>

          <div className="flex max-h-[92vh] max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.src}
              src={current.src}
              alt={current.alt || ""}
              className="fx-lightbox-img max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <p className="mt-4 text-sm tabular-nums text-slate-400">
              {selectedIndex + 1} / {images.length}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className={`${btn} right-3 h-12 w-12 sm:right-6`}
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
