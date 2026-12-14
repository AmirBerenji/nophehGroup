import type { Metadata } from "next";
import { Megaphone, Target, Search, BarChart3, Repeat } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import Reveal from "../component/motion/Reveal";

export const metadata: Metadata = {
  title: "Marketing Strategy",
  description:
    "Marketing strategy consultation from Nofeh Code Studio — audience research, brand positioning, and data-driven campaign strategy that turns attention into customers.",
  alternates: {
    canonical: "https://www.nofehstudio.com/marketing",
  },
  openGraph: {
    title: "Marketing Strategy | Nofeh Code Studio",
    description:
      "Audience research, brand positioning, and data-driven campaign strategy that turns attention into customers.",
    url: "https://www.nofehstudio.com/marketing",
  },
};

export default function MarketinPage() {
  const features = [
    "Audience & competitor research",
    "Brand positioning that stands out",
    "Channel-by-channel strategy",
    "Data-driven, measurable results",
  ];

  const offerings = [
    {
      icon: Search,
      title: "Audience research",
      description: "We identify who your customers are and what makes them act.",
    },
    {
      icon: Target,
      title: "Brand positioning",
      description: "A clear, consistent message that sets you apart from competitors.",
    },
    {
      icon: BarChart3,
      title: "Campaign strategy",
      description: "Targeted plans across the channels that matter most to your goals.",
    },
    {
      icon: Repeat,
      title: "Ongoing optimization",
      description: "We track performance and refine the approach as results come in.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Marketing Strategy"
        icon={Megaphone}
        titleBefore="Strategies that turn attention into"
        titleAccent="customers"
        description="We analyze your brand's strengths and weaknesses to build a marketing strategy that actually fits your business. From identifying your ideal audience to optimizing every channel, we guide you with data-driven decisions that turn your vision into real, measurable growth."
        features={features}
        primary={{ label: "Book a consultation", href: "/#contactus" }}
        secondary={{ label: "See what we offer", href: "#what-we-offer" }}
        image="/assets/marketing.jpg"
        imageAlt="Marketing strategy consultation"
        accent="#fc8500"
      />

      <section id="what-we-offer" className="relative w-full overflow-hidden bg-[#04141c] px-4 py-20 sm:px-8 sm:py-28 md:px-16 lg:px-24">
        <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#fc8500]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionTitle eyebrow="What we offer" title="A strategy built around your business" accent="#fc8500" />

          <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
            {/* connecting line */}
            <Reveal className="pointer-events-none absolute bottom-0 left-6 top-0 w-px lg:hidden">
              <div className="fx-vline h-full w-full bg-gradient-to-b from-[#fc8500] to-[#209EBB]" />
            </Reveal>
            <Reveal className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px lg:block">
              <div className="fx-rule h-px w-full bg-gradient-to-r from-[#fc8500] via-[#fc8500]/60 to-[#209EBB]" />
            </Reveal>

            {offerings.map((item, i) => (
              <li key={item.title} className="relative pl-16 lg:pl-0 lg:pt-16">
                <span className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#fc8500]/60 bg-[#04141c] text-lg font-bold text-[#fc8500] shadow-[0_0_30px_rgba(252,133,0,0.3)]">
                  {i + 1}
                </span>
                <Reveal delay={i * 150} variant="up">
                  <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#fc8500]/50 hover:bg-white/[0.07]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fc8500]/10 text-[#fc8500] transition-colors duration-300 group-hover:bg-[#fc8500] group-hover:text-[#04141c]">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
