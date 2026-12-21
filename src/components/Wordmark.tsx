/**
 * The one Zenith wordmark (Lavine, 21 Dec 2026): Shreyas's form from main, the word "Zenith" in
 * title case with tight tracking, set in Playfair Display 500 exactly like the original site logo (Lavine 21 Dec 2026: "It's got to be the original Zenith logo. Don't change it."). Used by every header, footer,
 * the flywheel hub and hero cards. Never render the logo any other way (no Inter, no spaced caps).
 * Styling lives in src/index.css (.zenith-wordmark) so it works inside and outside the .zen shell.
 */
export function Wordmark({ size = 24, className = "" }: { size?: 13 | 17 | 20 | 24 | 32; className?: string }) {
  return (
    <span className={`zenith-wordmark${className ? ` ${className}` : ""}`} style={{ fontSize: size }}>
      Zenith
    </span>
  );
}

export default Wordmark;
