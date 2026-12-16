import type { Metadata } from "next";
import Image from "next/image";
import { Code2 } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import Reveal from "../component/motion/Reveal";
import Counter from "../component/motion/Counter";
import WarehouseWorkflow from "./WarehouseWorkflow";
import SlackStockDemo from "./SlackStockDemo";
import BookingDemo from "./BookingDemo";
import { DemoProvider } from "./demo/useDemo";

export const metadata: Metadata = {
  title: "Website & App Design",
  description:
    "Custom website and mobile app design services from Nofeh Code Studio — responsive, SEO-friendly, user-focused designs that turn visitors into customers.",
  alternates: {
    canonical: "https://www.nofehstudio.com/webdesign",
  },
  openGraph: {
    title: "Website & App Design | Nofeh Code Studio",
    description:
      "Custom website and mobile app design services — responsive, SEO-friendly, user-focused designs that turn visitors into customers.",
    url: "https://www.nofehstudio.com/webdesign",
  },
};

export default function WebDesignPage() {
  // Sample customer data - replace with your actual customer logos and URLs
  const customers = [
    { id: 1, name: "El rincon del sabor", logo: "/assets/images/customer/elrincon.png", url: "https://elrincondsabor.es/" },
    { id: 2, name: "Kidoo Hub", logo: "/assets/images/customer/kidoohub.png", url: "https://kidoohub.com/en" },
    { id: 3, name: "Maral Amirkian", logo: "/assets/images/customer/maral.png", url: "https://maralamirkian.com/" },
    { id: 4, name: "Findo hub", logo: "/assets/images/customer/findo.png", url: "https://findohub.com/" },
    { id: 5, name: "Pety hub", logo: "/assets/images/customer/petyhub.png", url: "https://petyhub.com/" },
    { id: 6, name: "AURELIE", logo: "/assets/images/customer/aurelie.png", url: "https://bridal-inky.vercel.app/" },
    { id: 7, name: "Solace", logo: "/assets/images/customer/solace.png", url: "https://solace-livid-five.vercel.app/" },
    { id: 8, name: "Movement", logo: "/assets/images/customer/movement.png", url: "https://movement.college/crm" },
  ];

  const features = [
    "Responsive, mobile-first layouts",
    "SEO-friendly structure & speed",
    "Custom UI/UX, not templates",
    "Ongoing support & maintenance",
  ];

  const logoTile = (c: (typeof customers)[number], hidden = false) => (
    <a
      key={`${c.id}-${hidden}`}
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${c.name}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group mx-3 flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white p-4 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-2 hover:border-green-400/60 hover:shadow-[0_20px_40px_rgba(74,222,128,0.2)] sm:h-32 sm:w-32"
    >
      <Image
        src={c.logo}
        alt={hidden ? "" : c.name}
        width={150}
        height={150}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
      />
    </a>
  );

  return (
    <>
      <PageHero
        eyebrow="Website & App Design"
        icon={Code2}
        titleBefore="Designs that turn visitors into"
        titleAccent="customers"
        description="We blend creativity with functionality to create visually stunning, user-friendly websites and apps that captivate your audience and drive engagement. Every element is tailored to your business goals so your digital platform doesn't just look great — it converts."
        features={features}
        primary={{ label: "Start Your Project", href: "/#contactus" }}
        secondary={{ label: "See Our Work", href: "#warehouse-workflow" }}
        image="/assets/websitedesign.jpg"
        imageAlt="Website and app design"
        accent="#4ade80"
      />

      <DemoProvider>
        <WarehouseWorkflow />
        <SlackStockDemo />
        <BookingDemo />
      </DemoProvider>

      <section id="our-clients" className="relative w-full overflow-hidden px-4 py-20 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[60%] -translate-x-1/2 rounded-full bg-green-400/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionTitle eyebrow="Trusted by" title="Brands we've helped grow online" accent="#4ade80" />

          <Reveal variant="scale" className="glass mx-auto mb-14 w-fit rounded-3xl px-12 py-8 text-center">
            <p className="text-6xl font-extrabold text-white sm:text-7xl">
              <Counter to={customers.length} suffix="+" />
            </p>
            <p className="mt-2 text-sm uppercase tracking-widest text-slate-400">Client websites live</p>
          </Reveal>
        </div>

        <div className="fx-marquee relative">
          <div className="fx-marquee-track">
            {customers.map((c) => logoTile(c))}
            {customers.map((c) => logoTile(c, true))}
          </div>
        </div>
      </section>
    </>
  );
}
