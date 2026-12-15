import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import BackToTop from "./motion/BackToTop";
import Reveal from "./motion/Reveal";

const links = [
  { label: "Home", href: "/" },
  { label: "Website & App Design", href: "/webdesign" },
  { label: "Marketing Strategy", href: "/marketing" },
  { label: "Brand Photography", href: "/photography" },
  { label: "Contact", href: "/#contactus" },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/share/1CoNkKtDE5/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/nofeh_code_studio/", icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nofeh-code-studio/", icon: Linkedin },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#020c12] text-slate-300">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#209EBB]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 pt-16">
        <div className="glass flex flex-col gap-10 rounded-3xl p-6 sm:p-8 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-3">
            <Image src="/assets/logo.png" alt="Nofeh Code Studio logo" width={50} height={50} />
            <span className="text-lg font-semibold text-white">Nofeh Code Studio</span>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="relative text-slate-400 transition-colors duration-300 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#fc8500] after:transition-transform after:duration-300 hover:after:scale-x-100">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Nofeh Code Studio on ${s.label}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-1 hover:border-[#209EBB] hover:text-[#209EBB]"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Oversized wordmark */}
        <Reveal variant="up" className="select-none">
          <p
            translate="no"
            aria-hidden
            className="mt-14 text-center font-black leading-none tracking-tighter text-[22vw] md:text-[17vw] bg-gradient-to-b from-white/25 to-white/0 bg-clip-text text-transparent"
          >
            NOFEH
          </p>
        </Reveal>

        <div className="relative flex items-center justify-between border-t border-white/10 py-6 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Nofeh Code Studio. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
