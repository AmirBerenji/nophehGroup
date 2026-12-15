import Image from "next/image";
import Reveal from "./motion/Reveal";

export default function Description() {
  return (
    <section className="relative overflow-hidden bg-[#04141c]/70 py-20 text-white backdrop-blur-sm sm:py-28" id="about">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#209EBB]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#fc8500]/10 blur-[120px]" />

      <div className="container relative mx-auto grid grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 md:px-10 lg:px-16">
        <Reveal variant="left" className="glass flex flex-col justify-center rounded-3xl p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4fd0ee] sm:text-sm">
            About us
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">
            Captivate Your <span className="text-[#4fd0ee]">Audience</span>
          </h2>
          <div className="fx-rule mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] to-[#fc8500]" />
          <p className="mt-6 text-left text-base leading-relaxed text-slate-300 md:text-lg">
            Nofeh, based in Yerevan, AM, transforms brands through powerful
            imagery and strategic marketing. Our professional photography
            services showcase your unique story, while our tailored marketing
            strategies ensure your message resonates with your target audience.
            Elevate your brand’s visual identity and connect with your customers
            like never before. Let us help you make a lasting impression that
            drives engagement and growth.
          </p>
        </Reveal>

        <Reveal variant="curtain" delay={150} className="relative flex items-center justify-center">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#209EBB]/30 to-[#fc8500]/25 blur-3xl" />
          <Image
            src="/assets/likeboss.jpg"
            alt="The Nofeh Code Studio team"
            width={500}
            height={500}
            className="relative h-auto w-full max-w-sm rounded-3xl border border-white/20 shadow-2xl transition-transform duration-[1200ms] ease-out hover:scale-[1.03] md:max-w-md"
          />
        </Reveal>

      </div>
    </section>
  );
}
