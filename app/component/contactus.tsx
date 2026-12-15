import React from "react";
import { Phone, Mail, Clock3, Facebook, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import Reveal from "./motion/Reveal";
import Magnetic from "./motion/Magnetic";

const social = [
  { label: "Facebook", href: "https://www.facebook.com/share/1CoNkKtDE5/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/nofeh_code_studio/", icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nofeh-code-studio/", icon: Linkedin },
];

export default function ContactUs() {
  const cardCls =
    "glass glass-hover rounded-2xl p-5";
  return (
    <section
      id="contactus"
      className="relative w-full overflow-hidden bg-[#020c12]/85 px-4 py-20 sm:px-6 sm:py-28 lg:px-12"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[60%] -translate-x-1/2 rounded-full bg-[#209EBB]/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <Reveal variant="left">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4fd0ee] sm:text-sm">
            Contact
          </p>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-white md:text-6xl">
            Get in <span className="text-[#fc8500]">Touch</span>
          </h2>
          <p className="mt-6 text-left text-lg leading-relaxed text-slate-300">
            At Nofeh, we&#39;re always here to help with your creative and
            business needs. Whether you&#39;re looking for photography,
            videography, branding, media consultation, or professional
            programming services such as website and mobile app design and
            development, don&#39;t hesitate to connect with us.
            <br />
            <br />
            Our team is passionate about turning your ideas into visual and
            digital stories. Drop us a message or visit us at our studio in
            Armenia.
          </p>
          <div className="mt-8">
            <Magnetic>
              <a
                href="mailto:nofehcodestudio@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full bg-[#fc8500] px-7 py-4 font-semibold text-[#04141c] shadow-lg shadow-[#fc8500]/25 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:bg-[#209EBB] active:scale-[0.98]"
              >
                Email Us
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <div className="grid gap-4 text-slate-200">
          <Reveal variant="right" delay={100}>
            <div className={cardCls}>
              <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                <Phone className="h-4 w-4 text-[#209EBB]" /> Phone
              </h3>
              <a href="tel:+37495838831" className="text-xl text-white hover:text-[#209EBB]">
                +374 95 838 831
              </a>
            </div>
          </Reveal>
          <Reveal variant="right" delay={200}>
            <div className={cardCls}>
              <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                <Mail className="h-4 w-4 text-[#209EBB]" /> Email
              </h3>
              <a href="mailto:nofehcodestudio@gmail.com" className="break-all text-xl text-white hover:text-[#209EBB]">
                nofehcodestudio@gmail.com
              </a>
            </div>
          </Reveal>
          <Reveal variant="right" delay={300}>
            <div className={cardCls}>
              <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                <Clock3 className="h-4 w-4 text-[#209EBB]" /> Business Hours
              </h3>
              <p className="text-xl text-white">Mon - Fri: 8:00 AM - 7:00 PM</p>
            </div>
          </Reveal>
          <Reveal variant="right" delay={400}>
            <div className={cardCls}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Follow Us</h3>
              <div className="flex gap-3">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Nofeh Code Studio on ${s.label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-1 hover:border-[#fc8500] hover:text-[#fc8500]"
                  >
                    <s.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
