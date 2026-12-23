import { formatAmd } from "../../lib/pricing";
import type { SiteLang } from "../../lib/lang";

/** A price. Always rendered left-to-right so "14,900 AMD" never flips inside Persian text. */
export default function Amd({ value, lang, className = "" }: { value: number; lang: SiteLang; className?: string }) {
  return (
    <bdi dir="ltr" className={`whitespace-nowrap ${className}`.trim()}>
      {formatAmd(value, lang)}
    </bdi>
  );
}
