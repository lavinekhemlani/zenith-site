import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Scrolls to the top on every route change (except browser back/forward), or to the #hash target when there is one.
 * The target may not exist yet (lazy pages, hydration), so it is retried for a short while; this is what makes
 * header links like /community#impact land on the section when arriving from another page (21 Dec 2026).
 */
export function ScrollToTop() {
  const { pathname, search, hash } = useLocation();
  const navigationType = useNavigationType();
  const first = useRef(true);

  useEffect(() => {
    const initial = first.current;
    first.current = false;
    // Back/forward keeps the browser's own position; the first load still honours a #hash.
    if (navigationType === "POP" && !(initial && hash)) return;

    if (hash) {
      let id = "";
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        id = hash.slice(1);
      }
      let tries = 0;
      let timer: number | undefined;
      const go = () => {
        const el = id ? document.getElementById(id) : null;
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }
        if (tries++ < 40) timer = window.setTimeout(go, 50);
        else if (!initial) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      };
      go();
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, search, hash, navigationType]);

  return null;
}

export default ScrollToTop;
