import Image from "next/image";
import Link from "next/link";
import { Camera, Code2, Megaphone, ArrowUpRight } from "lucide-react";
import Reveal from "./motion/Reveal";

const data = [
  {
    img: "/assets/brandphotography.jpg",
    title: "Brand photography",
    description: "Transform your brand with stunning visuals that tell your story.",
    href: "/photography",
    icon: Camera,
    accent: "#209EBB",
  },
  {
    img: "/assets/websitedesign.jpg",
    title: "Website and app design",
    description: "Turning your vision into a website that’s as powerful as it is beautiful.",
    href: "/webdesign",
    icon: Code2,
    accent: "#4ade80",
  },
  {
    img: "/assets/marketing.jpg",
    title: "Marketing strategy",
    description: "Unlock your brand's potential with tailored marketing strategies.",
    href: "/marketing",
    icon: Megaphone,
    accent: "#fc8500",
  },
];

export default function Card() {
  return (
    <section className="relative w-full bg-[#04141c]/95 backdrop-blur-sm" id="service">
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pt-28 lg:px-10">
        <Reveal className="mb-14 text-center">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#209EBB] sm:text-sm">
            What we do
          </h2>
          <p className="mt-3 text-3xl font-bold text-white md:text-5xl">Our Services</p>
          <div className="fx-rule mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] via-green-400 to-[#fc8500]" />
        </Reveal>

        {/* Stacked panels: each one sticks, the next slides over it (desktop). */}
        <div className="flex flex-col gap-8">
          {data.map((item, i) => (
            <div
              key={item.title}
              className="md:sticky"
              style={{ top: `${96 + i * 24}px` }}
            >
              <Reveal variant="up">
                <Link
                  href={item.href}
                  className="fx-tap group relative grid overflow-hidden rounded-3xl border border-white/10 bg-[#0a1f2b] shadow-[0_30px_80px_rgba(0,0,0,0.5)] md:h-[420px] md:grid-cols-2"
                >
                  <div
                    className={`relative h-64 overflow-hidden md:h-full ${i % 2 === 1 ? "md:order-2" : ""}`}
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="fx-settle object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f2b] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0a1f2b]/50" />
                  </div>

                  <div className="relative flex flex-col justify-center p-8 md:p-12">
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-[80px] transition-opacity duration-700 group-hover:opacity-50"
                      style={{ background: item.accent }}
                    />
                    <span
                      className="text-6xl font-black leading-none opacity-20 md:text-8xl"
                      style={{ color: item.accent }}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10"
                      style={{ color: item.accent }}
                    >
                      <item.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-2xl font-bold text-white md:text-4xl">{item.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-slate-300">{item.description}</p>
                    <span
                      className="mt-8 inline-flex items-center gap-2 font-semibold"
                      style={{ color: item.accent }}
                    >
                      Explore
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                    <div
                      className="fx-touch-line mt-5 h-0.5 w-0 transition-all duration-700 group-hover:w-full"
                      style={{ background: item.accent }}
                    />
                  </div>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
