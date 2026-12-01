/**
 * The Laima logo — the handwritten «Laima» of their avatar and shopping bags (plum on blush), traced into an
 * alpha PNG (public/brand/laima.png) and used as a CSS mask, so it takes currentColor.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`logo ${className}`} role="img" aria-label="Laima" />;
}
