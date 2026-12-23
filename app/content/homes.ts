import { HOME } from "./home";
import { HOME_HY } from "./home.hy";
import { HOME_FA } from "./home.fa";
import type { HomeContent } from "./home";
import type { SiteLang } from "../lib/lang";

/** Home page copy by language. Every entry has the same type, so a missing field fails the build. */
export const HOMES: Record<SiteLang, HomeContent> = { en: HOME, hy: HOME_HY, fa: HOME_FA };
