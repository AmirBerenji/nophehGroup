import { Plus_Jakarta_Sans, Noto_Sans_Armenian, Vazirmatn } from "next/font/google";

/** English and Latin text (brand names, phone numbers, technical terms) on every page. */
export const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], display: "swap" });

/** Armenian script. Loaded only by the /hy layout. */
export const notoArmenian = Noto_Sans_Armenian({ subsets: ["armenian"], display: "swap", variable: "--font-hy" });

/** Persian / Arabic script. Loaded only by the /fa layout. */
export const vazirmatn = Vazirmatn({ subsets: ["arabic", "latin"], display: "swap", variable: "--font-fa" });
