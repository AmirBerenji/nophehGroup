import type { CSSProperties } from "react";

/**
 * Animated headline text that stays readable to crawlers and screen readers.
 * - Real spaces ({" "}) sit between the word/letter spans, so textContent reads "Web Design in Yerevan".
 * - The animated spans are aria-hidden; the full text lives in `aria-label` on the heading
 *   (pass `label` to <Heading/> usage) and in a visually hidden copy.
 * - Animation starts from a VISIBLE state (see .fx-rise-soft), so the headline paints on first frame.
 */
export function AnimatedWords({
  text,
  start = 0,
  step = 70,
  className = "",
  style,
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span
            aria-hidden="true"
            className={`fx-rise-soft ${className}`}
            style={{ animationDelay: `${start + i * step}ms`, ...style }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

/** Letter-by-letter variant for short brand text. Spaces are real spaces. */
export function AnimatedLetters({
  text,
  start = 0,
  step = 55,
  className = "",
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  return (
    <>
      {text.split("").map((ch, i) =>
        ch === " " ? (
          " "
        ) : (
          <span
            key={i}
            aria-hidden="true"
            className={`fx-rise-soft ${className}`}
            style={{ animationDelay: `${start + i * step}ms` }}
          >
            {ch}
          </span>
        )
      )}
    </>
  );
}
