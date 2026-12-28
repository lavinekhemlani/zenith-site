import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import team from "@/content/team.json";
import "@/v2/styles/team.css";
import lavine from "@/assets/team/lavine-ceo.jpeg";
import shreyas from "@/assets/team/shreyas-manchanda.png";
import richard from "@/assets/founders/richard-pattle.jpg";
import josh from "@/assets/team/josh-kriesel.jpg";
import kate from "@/assets/founders/kate-boyer.jpg";
import evan from "@/assets/founders/evan-meagher.jpg";
import jimmy from "@/assets/board/jimmy-ku.jpeg";
import abbas from "@/assets/board/abbas-kazmi.jpg";
import nikhil from "@/assets/board/nikhil-arora.jpeg";
import matt from "@/assets/board/matt-singer.jpeg";
import raymond from "@/assets/board/raymond-oleary.jpg";
// Sources for these five: cockpit handoff/files/team/photos/SOURCES.md (21 Dec 2026). Shalen's and Sanjeet's
// originals are low resolution: card size only, never a larger display.
import charles from "@/assets/team/charles-wong.jpg";
import elle from "@/assets/team/elle-xu.jpg";
import kariem from "@/assets/team/kariem-abdel-maksoud.jpg";
import thierry from "@/assets/team/thierry-olive.jpg";
import sanjeet from "@/assets/team/sanjeet-sahni.jpg";
import shalen from "@/assets/team/shalen-shivpuri.jpg";

// Real photos only (Lavine, 21 Dec 2026: "EVERYONE NEEDS TO HAVE A REAL PHOTO"). A person with no
// photo yet shows the card with no image box: never initials, a placeholder or a silhouette.
export const photos: Record<string, string> = { lavine, shreyas, richard, josh, kate, evan, abbas, jimmy, nikhil, matt, raymond, charles, elle, sanjeet, shalen, thierry, kariem };

export type Person = { name: string; role: string; image?: string; bio?: string; coverage?: string; linkedin?: string };

/** Quiet text link to the person's own LinkedIn profile (Lavine, 26 Dec 2026: "add everyone's LinkedIn"). */
function LinkedInLink({ person, className }: { person: Person; className: string }) {
  if (!person.linkedin) return null;
  return (
    <a className={className} href={person.linkedin} target="_blank" rel="noopener" aria-label={`${person.name} on LinkedIn (opens in a new tab)`}>
      LinkedIn
    </a>
  );
}

/** URL slug for a person: "Josh Kriesel, Ph.D." -> "josh-kriesel", "Raymond O'Leary" -> "raymond-oleary". Used for /firm/team#slug. */
export const personSlug = (name: string) =>
  name.split(",")[0].toLowerCase().replace(/['\u2019.]/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** One crop and one black and white filter for every photo; same size for everyone. */
export function Portrait({ person, eager = false }: { person: Person; eager?: boolean }) {
  const src = person.image ? photos[person.image] : undefined;
  if (!src) return null;
  return (
    <div className="portrait team-portrait">
      <img src={src} alt={person.name} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

const paragraphsOf = (bio?: string) => (bio ? bio.split(/\n\n/) : []);

// Abbreviations that end in a full stop but never end a sentence in these bios.
const NO_END = /(?:\b(?:Ph\.D|Inc|Ltd|Co|Corp|Dr|Mr|Mrs|Ms|St|Jr|Sr|vs|e\.g|i\.e|No|U\.S|U\.K|M\.B\.A|B\.A|B\.Sc|M\.Sc)|\b[A-Z])$/;

/** Sentences of a bio, word for word: split on . ! ? followed by a space and a capital or a digit, skipping abbreviations. */
export function sentencesOf(bio?: string): string[] {
  const text = (bio ?? "").replace(/\s+/g, " ").trim();
  if (!text) return [];
  const out: string[] = [];
  let start = 0;
  const re = /[.!?](?=\s+[A-Z0-9"\u201c(])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const before = text.slice(start, m.index);
    if (NO_END.test(before)) continue;
    out.push(text.slice(start, m.index + 1).trim());
    start = m.index + 1;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

/**
 * Short visible bio (Lavine, 21 Dec 2026: "Everyone should have bio, just not so lengthy, but also not so short"):
 * the first 2 sentences verbatim, or 3 when 2 come to under 25 words. Never cut mid-sentence.
 */
export function shortBio(bio?: string): string {
  const s = sentencesOf(bio);
  const words = (xs: string[]) => xs.join(" ").split(" ").length;
  let n = Math.min(2, s.length);
  if (words(s.slice(0, n)) < 25 && s.length > n) n = 3;
  return s.slice(0, n).join(" ");
}

/**
 * Compact card (Lavine, 21 Dec 2026: "the photos feel a lot larger than they should be"): photo, name, role,
 * coverage. The full bio stays in the DOM (prerendered, for search and AI answers) and the drawer reveals it.
 */
export function PersonCard({ person, showCoverage = false, onOpen }: { person: Person; showCoverage?: boolean; onOpen?: (p: Person) => void }) {
  const slug = personSlug(person.name);
  const paragraphs = paragraphsOf(person.bio);
  return (
    <article className="pc" id={slug}>
      <div className="pc-photo">
        <Portrait person={person} />
        {paragraphs.length > 0 && <span className="pc-plus" aria-hidden="true">+</span>}
      </div>
      <h3 className="pc-name">
        {paragraphs.length > 0 ? (
          <a className="pc-open" href={`/firm/team#${slug}`} aria-haspopup="dialog"
            onClick={(e) => { if (onOpen && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); onOpen(person); } }}>
            {person.name}
          </a>
        ) : person.name}
      </h3>
      <p className="pc-role">{person.role}</p>
      {showCoverage && person.coverage && <p className="pc-cov">{person.coverage}</p>}
      {paragraphs.length > 0 && <p className="pc-short">{shortBio(person.bio)}</p>}
      {(paragraphs.length > 0 || person.linkedin) && (
        <div className="pc-foot">
          {paragraphs.length > 0 && <span className="pc-more" aria-hidden="true">Read full bio</span>}
          <LinkedInLink person={person} className="pc-in" />
        </div>
      )}
      {paragraphs.length > 0 && (
        <div className="pc-bio">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      )}
    </article>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Side panel on desktop, full-screen sheet on phone. Esc, the X or a click outside closes it; focus is trapped inside. */
export function BioDrawer({ person, showCoverage, onClose }: { person: Person; showCoverage: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); html.style.overflow = prev; back?.focus?.(); };
  }, [onClose]);
  const titleId = `bio-title-${personSlug(person.name)}`;
  return (
    <div className="bio-layer" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bio-drawer" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panel}>
        <button type="button" className="bio-close" onClick={onClose} ref={closeBtn} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.25" fill="none" /></svg>
        </button>
        <div className="bio-body">
          <div className="bio-photo"><Portrait person={person} eager /></div>
          {showCoverage && person.coverage && <p className="bio-cov">{person.coverage}</p>}
          <h2 className="bio-name" id={titleId}>{person.name}</h2>
          <p className="bio-role">{person.role}</p>
          <LinkedInLink person={person} className="bio-li" />
          <div className="bio-text">{paragraphsOf(person.bio).map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </div>
    </div>
  );
}

/** Compact equal grid; clicking a card opens its bio in the drawer. /firm/team#slug opens that person. */
export function PeopleGrid({ people, showCoverage = false, variant }: { people: Person[]; showCoverage?: boolean; variant?: "lead" }) {
  const [open, setOpen] = useState<Person | null>(null);
  const bySlug = (slug: string) => people.find((p) => personSlug(p.name) === slug && p.bio);
  useEffect(() => {
    const sync = () => setOpen(bySlug(decodeURIComponent(window.location.hash.slice(1))) ?? null);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [people]);
  const openPerson = useCallback((p: Person) => {
    window.history.replaceState(window.history.state, "", `#${personSlug(p.name)}`);
    setOpen(p);
  }, []);
  const close = useCallback(() => {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    setOpen(null);
  }, []);
  return (
    <>
      <div className={`pc-grid${variant === "lead" ? " pc-grid-lead" : ""}`}>
        {people.map((p) => <PersonCard key={p.name} person={p} showCoverage={showCoverage} onOpen={openPerson} />)}
      </div>
      {open && createPortal(<BioDrawer person={open} showCoverage={showCoverage} onClose={close} />, document.querySelector(".zen") ?? document.body)}
    </>
  );
}

/** Division head(s) for an industry slug, in the order set in team.json "industryHeads". */
export function headsForIndustry(slug: string): Person[] {
  const map = (team as { industryHeads?: Record<string, string[]> }).industryHeads ?? {};
  const everyone = team.sections.flatMap((s) => s.people as Person[]);
  return (map[slug] ?? []).map((n) => everyone.find((p) => p.name === n)).filter((p): p is Person => Boolean(p));
}

export function peopleByName(names: string[]): Person[] {
  const everyone = team.sections.flatMap((s) => s.people as Person[]);
  return names.map((n) => everyone.find((p) => p.name === n)).filter((p): p is Person => Boolean(p));
}
