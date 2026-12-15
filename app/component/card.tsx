import Image from "next/image";
import Link from "next/link";
import { Camera, Code2, Megaphone, ArrowUpRight, Rocket } from "lucide-react";
import Reveal from "./motion/Reveal";
import Tilt from "./motion/Tilt";
import Counter from "./motion/Counter";

const services = [
  {
    img: "/assets/brandphotography.jpg",
    title: "Brand photography",
    description: "Transform your brand with stunning visuals that tell your story.",
    href: "/photography",
    icon: Camera,
    accent: "#35c4e6",
    span: "lg:col-span-2 lg:row-span-2",
    big: true,
  },
  {
    img: "/assets/websitedesign.jpg",
    title: "Website and app design",
    description: "Turning your vision into a website that’s as powerful as it is beautiful.",
    href: "/webdesign",
    icon: Code2,
    accent: "#4ade80",
    span: "lg:col-span-2",
    big: false,
  },
  {
    img: "/assets/marketing.jpg",
    title: "Marketing strategy",
    description: "Unlock your brand's potential with tailored marketing strategies.",
    href: "/marketing",
    icon: Megaphone,
    accent: "#fc8500",
    span: "lg:col-span-2",
    big: false,
  },
];

const stats = [
  { to: 8, suffix: "+", label: "Client websites live" },
  { to: 3, suffix: "", label: "Core disciplines" },
  { to: 4, suffix: "", label: "Photography specialities" },
];

export default function Card() {
  return (
    <section className="relative w-full bg-[#04141c]/70 backdrop-blur-sm" id="service">
      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-10">
        <Reveal className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4fd0ee] sm:text-sm">
            What we do
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">Our Services</h2>
          <div className="fx-rule mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] via-green-400 to-[#fc8500]" />
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px]">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className={`h-full ${s.span} ${s.big ? "sm:col-span-2" : ""}`}>
              <Tilt className="h-full" max={3}>
                <Link
                  href={s.href}
                  className="fx-glow-card fx-sheen fx-tap group glass-hover relative block h-full min-h-[300px] overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)] lg:min-h-0"
                >
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="fx-settle object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04141c]/85 via-[#04141c]/10 to-transparent" />

                  <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#04141c]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>

                  <div className={`glass-strong absolute inset-x-3 bottom-3 rounded-2xl ${s.big ? "p-3 sm:p-5" : "p-3 sm:p-4"}`}>
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 sm:h-10 sm:w-10"
                        style={{ color: s.accent }}
                      >
                        <s.icon className="h-5 w-5" />
                      </span>
                      <h3 className={`font-bold leading-tight text-white ${s.big ? "text-base sm:text-2xl" : "text-base sm:text-lg"}`}>{s.title}</h3>
                    </div>
                    <p className={`mt-1.5 line-clamp-2 text-xs leading-snug text-slate-200 sm:mt-2 sm:text-sm sm:leading-relaxed ${s.big ? "sm:line-clamp-none" : "lg:line-clamp-1"}`}>{s.description}</p>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}

          {stats.map((s, i) => (
            <Reveal key={s.label} delay={360 + i * 100} className="h-full">
              <div className="glass glass-hover flex h-full min-h-[150px] flex-col justify-between rounded-3xl p-6">
                <p className="text-5xl font-extrabold text-white">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="text-sm font-medium text-slate-300">{s.label}</p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={660} className="h-full">
            <Link
              href="/#contactus"
              className="fx-tap group relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br from-[#209EBB] to-[#1856FF] p-6 shadow-[0_20px_50px_-20px_rgba(24,86,255,0.7)] transition-transform duration-500 hover:-translate-y-1"
            >
              <Rocket className="h-7 w-7 text-white" />
              <span className="flex items-end justify-between gap-2 text-xl font-bold leading-tight text-white">
                Start a Project
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
