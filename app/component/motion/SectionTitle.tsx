import Reveal from "./Reveal";

/** Eyebrow + big title + growing accent rule, revealed on scroll. */
export default function SectionTitle({
  eyebrow,
  title,
  accent = "#209EBB",
  align = "center",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mb-8 text-center sm:mb-14" : "mb-8 sm:mb-14"}>
      <p
        className="text-xs font-semibold uppercase tracking-widest sm:text-sm"
        style={{ color: accent }}
      >
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <div
        className={`fx-rule mt-4 h-1 w-24 sm:mt-5 rounded-full ${align === "center" ? "mx-auto" : ""}`}
        style={{ background: `linear-gradient(90deg, ${accent}, #fc8500)` }}
      />
    </Reveal>
  );
}
