import Image from "next/image";
import { CASE_STUDY_LABELS, type CaseStudyData } from "../../content/caseStudies";
import type { SiteLang } from "../../lib/lang";

/**
 * Reusable case-study block: client, problem, what we built, result, images, link.
 * Not used on any page yet (see app/content/caseStudies.ts). Text comes from the entry as written; the labels are per language.
 */
export default function CaseStudy({ data, lang = "en" }: { data: CaseStudyData; lang?: SiteLang }) {
  const t = CASE_STUDY_LABELS[lang];
  const block = "glass rounded-2xl p-5 sm:p-6";
  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-8">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">{data.client}</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <section className={block}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#fc8500]">{t.problem}</h2>
          <p className="mt-2 leading-relaxed text-slate-300">{data.problem}</p>
        </section>
        <section className={block}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#fc8500]">{t.built}</h2>
          <p className="mt-2 leading-relaxed text-slate-300">{data.built}</p>
        </section>
        <section className={block}>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#fc8500]">{t.result}</h2>
          <p className="mt-2 leading-relaxed text-slate-300">{data.result}</p>
        </section>
      </div>
      {data.images.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {data.images.map((img) => (
            <Image key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full rounded-2xl" />
          ))}
        </div>
      )}
      {data.link && (
        <a href={data.link.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#17809a] px-6 font-semibold text-white hover:bg-[#fc8500]">
          {t.visit} {data.link.label}
        </a>
      )}
    </article>
  );
}
