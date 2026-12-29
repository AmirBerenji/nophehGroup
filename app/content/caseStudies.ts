/**
 * Case-study template. NO case study is published: the list is empty and there is no route.
 *
 * TODO(owner): send real details for a client (name and permission to name them, the problem, what we built,
 * a measured result, real images, link). Only then add an entry below and a route that renders <CaseStudy />.
 * Do not add placeholder or estimated results: every field is shown to visitors as written.
 */
export type CaseStudyData = {
  slug: string;
  /** Client name, used with their permission */
  client: string;
  /** The business problem, in the client's terms */
  problem: string;
  /** What Nofeh Code Studio built or shot */
  built: string;
  /** A real, checkable result. Leave the entry out of the list if there is none. */
  result: string;
  /** Real project images only */
  images: { src: string; alt: string; width: number; height: number }[];
  /** The live site or project, if there is one */
  link?: { href: string; label: string };
  /** ISO date */
  published: string;
};

export const CASE_STUDIES: CaseStudyData[] = [];

export const CASE_STUDY_LABELS = {
  en: { problem: "The problem", built: "What we built", result: "The result", visit: "Visit" },
  hy: { problem: "Խնդիրը", built: "Ինչ ստեղծեցինք", result: "Արդյունքը", visit: "Այցելել" },
  fa: { problem: "مسئله", built: "چه ساختیم", result: "نتیجه", visit: "بازدید" },
} as const;
