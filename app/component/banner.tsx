import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Splits text into per-letter spans that rise in with a stagger (pure CSS). */
function Letters({ text, start = 0, step = 55, inner = "" }: { text: string; start?: number; step?: number; inner?: string }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="fx-rise"
          style={{ animationDelay: `${start + i * step}ms` }}
        >
          <span className={inner}>{ch === " " ? " " : ch}</span>
        </span>
      ))}
    </>
  );
}

export default function BannerMainPage() {
  return (
    <section
      className="relative h-screen w-full bg-transparent flex flex-col justify-center items-center text-center md:text-left overflow-hidden"
      id="home"
    >
      <div className="fx-parallax-fade text-slate-100 px-6 md:px-20 lg:px-56 will-change-transform">
        <span
          className="fx-rise glass !inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wider sm:tracking-widest text-slate-100/80"
          style={{ animationDelay: "200ms" }}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fc8500] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fc8500]" />
          </span>
          Creative &amp; Digital Studio &middot; Yerevan, Armenia
        </span>

        <h1 className="mt-6 font-bold text-4xl md:text-6xl lg:text-7xl [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]">
          <span translate="no" className="ml-3 text-4xl md:text-6xl lg:text-7xl text-[#209EBB] tracking-tight inline-block">
            <Letters text="NOFEH" start={450} step={90} />
          </span>
          <span className="ml-2 text-xl md:text-2xl lg:text-4xl text-[#fc8500] inline-block">
            <Letters text="Code Studio" start={950} step={45} />
          </span>
          <span className="sr-only">
            NOFEH Code Studio &mdash; Web &amp; App Design, Photography and Marketing Agency in Yerevan, Armenia
          </span>
        </h1>

        <p
          className="fx-rise !block mt-6 text-xl md:text-2xl lg:text-3xl text-[#fc8500]"
          style={{ animationDelay: "1500ms" }}
        >
          Where code feels and images speak
        </p>

        <div
          className="fx-rise !flex mt-12 flex-col sm:flex-row gap-4 justify-center md:justify-start"
          style={{ animationDelay: "1800ms" }}
        >
          <Link
            href="#service"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#209EBB] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#209EBB]/30 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:bg-[#fc8500] hover:shadow-[#fc8500]/40 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            View Our Service
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="#contactus"
            className="glass inline-flex items-center justify-center rounded-full px-7 py-3.5 font-semibold text-slate-100 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:border-[#fc8500] hover:text-[#fc8500] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Get in Touch
          </Link>
        </div>
      </div>

      <Link
        href="#about"
        aria-label="Scroll to learn more"
        className="absolute bottom-8 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-slate-100/60 hover:text-slate-100 transition-colors"
      >
        Scroll
        <span className="fx-scroll-line relative block h-12 w-px overflow-hidden bg-white/20" />
      </Link>
    </section>
  );
}
