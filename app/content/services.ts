import type { ServicePageContent } from "./types";
import type { SiteLang } from "../lib/lang";
import type { PageKey } from "./i18n";
import { WEBDESIGN } from "./webdesign";
import { WEBDESIGN_HY } from "./webdesign.hy";
import { WEBDESIGN_FA } from "./webdesign.fa";
import { MARKETING } from "./marketing";
import { MARKETING_HY } from "./marketing.hy";
import { MARKETING_FA } from "./marketing.fa";
import { PHOTOGRAPHY } from "./photography";
import { PHOTOGRAPHY_HY } from "./photography.hy";
import { PHOTOGRAPHY_FA } from "./photography.fa";
import { PRODUCT } from "./product";
import { PRODUCT_HY } from "./product.hy";
import { PRODUCT_FA } from "./product.fa";
import { PROPERTY } from "./property";
import { PROPERTY_HY } from "./property.hy";
import { PROPERTY_FA } from "./property.fa";
import { EVENT } from "./event";
import { EVENT_HY } from "./event.hy";
import { EVENT_FA } from "./event.fa";

/**
 * Full service-page content per language. A page listed here is rendered in full (all sections);
 * pages not listed yet still use the short summaries in content/i18n.ts.
 */
export const SERVICES: Partial<Record<PageKey, Record<SiteLang, ServicePageContent>>> = {
  webdesign: { en: WEBDESIGN, hy: WEBDESIGN_HY, fa: WEBDESIGN_FA },
  marketing: { en: MARKETING, hy: MARKETING_HY, fa: MARKETING_FA },
  photography: { en: PHOTOGRAPHY, hy: PHOTOGRAPHY_HY, fa: PHOTOGRAPHY_FA },
  product: { en: PRODUCT, hy: PRODUCT_HY, fa: PRODUCT_FA },
  property: { en: PROPERTY, hy: PROPERTY_HY, fa: PROPERTY_FA },
  event: { en: EVENT, hy: EVENT_HY, fa: EVENT_FA },
};
