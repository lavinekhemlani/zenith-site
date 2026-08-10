import { Section, SectionHead } from "@/v2/components/kit";
import { CTASection, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";

import lavineCeo from "@/assets/team/lavine-ceo.jpeg";
import shreyasManchanda from "@/assets/team/shreyas-manchanda.png";
import evanMeagher from "@/assets/founders/evan-meagher.jpg";
import richardPattle from "@/assets/founders/richard-pattle.jpg";
import mattSinger from "@/assets/board/matt-singer.jpeg";
import nikhilArora from "@/assets/board/nikhil-arora.jpeg";
import jimmyKu from "@/assets/board/jimmy-ku.jpeg";
import abiAdeoti from "@/assets/founders/abi-adeoti.jpg";
import karlJohansson from "@/assets/founders/karl-johansson.jpg";
import kateBoyer from "@/assets/founders/kate-boyer.jpg";

const team = [
  { name: "Lavine Hemlani", role: "Chief Executive Officer", image: lavineCeo },
  { name: "Shreyas Manchanda", role: "Chief Growth Officer", image: shreyasManchanda },
];

const board = [
  { name: "Evan Meagher", role: "Board Member", image: evanMeagher },
  { name: "Jimmy Ku", role: "Board Member", image: jimmyKu },
  { name: "Nikhil Arora", role: "Board Member", image: nikhilArora },
  { name: "Richard Pattle", role: "Board Member", image: richardPattle },
  { name: "Matt Singer", role: "Board Member", image: mattSinger },
];

const cfos = [
  { name: "Kate Boyer", role: "18+ years CEO experience, INC.5000 and Forbes recognition", image: kateBoyer },
  { name: "Karl Johansson", role: "41+ years experience, $200M IPO (M&A)", image: karlJohansson },
  { name: "Abi Adeoti", role: "20+ years scaling global FP&A functions", image: abiAdeoti },
  { name: "Evan Meagher", role: "Former CFO of CoreWeave ($23B IPO)", image: evanMeagher },
];

function PersonGrid({
  people,
  min = 220,
}: {
  people: { name: string; role: string; image: string }[];
  min?: number;
}) {
  return (
    <div
      style={{
        display: "grid",
        gap: 28,
        gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
      }}
    >
      {people.map((p) => (
        <article key={p.name}>
          <div style={{ aspectRatio: "1 / 1", overflow: "hidden", background: "var(--ink-05, #eee)" }}>
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <h3 style={{ fontSize: 18, margin: "14px 0 0" }}>{p.name}</h3>
          <p className="small" style={{ color: "var(--muted)", marginTop: 6 }}>
            {p.role}
          </p>
        </article>
      ))}
    </div>
  );
}

export default function Team() {
  return (
    <V2Page
      title="Team | Zenith"
      description="The people who run Zenith mandates across Hong Kong, Dubai and New York."
    >
      <PageHero
        eyebrow="Firm"
        title="The people on the mandate."
        lede="Senior people do the work. There is no layer between the person you meet and the person who runs the process."
        image={IMG.glass}
        crumbs={[{ to: "/v2", label: "Zenith" }]}
      />

      <Section>
        <SectionHead title="Team" />
        <PersonGrid people={team} min={260} />
      </Section>

      <Section>
        <SectionHead
          title="Board and advisors"
          support="Backed by leaders from top investment banks and venture firms."
        />
        <PersonGrid people={board} min={180} />
      </Section>

      <Section>
        <SectionHead
          title="Our CFOs"
          support="Operators who have built what you are building, matched to the mandate."
        />
        <PersonGrid people={cfos} min={220} />
      </Section>

      <CTASection title="Work with us on a live mandate." />
    </V2Page>
  );
}
