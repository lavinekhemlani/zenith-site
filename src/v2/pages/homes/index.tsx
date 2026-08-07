import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { V2Layout } from "@/v2/components/V2Layout";
import { Section, SectionHead } from "@/v2/components/kit";
import { VARIANTS } from "./shared";
import { Home1, Home2, Home3, Home4, Home5 } from "./VariantsA";
import { Home6, Home7, Home8, Home9, Home10 } from "./VariantsB";

const MAP: Record<string, () => JSX.Element> = {
  "1": Home1,
  "2": Home2,
  "3": Home3,
  "4": Home4,
  "5": Home5,
  "6": Home6,
  "7": Home7,
  "8": Home8,
  "9": Home9,
  "10": Home10,
};

function Switcher({ current }: { current?: string }) {
  return (
    <div style={{ borderBottom: "1px solid var(--line)", background: "var(--paper-2)" }}>
      <div
        className="container"
        style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", padding: "12px 28px" }}
      >
        <span className="mono">Homepage variants</span>
        {VARIANTS.map((v) => (
          <Link
            key={v.id}
            to={`/v2/home/${v.id}`}
            className={`pill${current === v.id ? " is-active" : ""}`}
            style={{ textDecoration: "none" }}
          >
            {v.id}. {v.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function HomeVariantsIndex() {
  return (
    <V2Layout>
      <Helmet>
        <title>Zenith — Homepage variants</title>
        <meta name="description" content="Ten fully populated homepage directions for the Zenith v2 rebuild." />
      </Helmet>
      <Switcher />
      <Section>
        <SectionHead title="Ten homepage directions" support="Same palette, same type, same content. Different composition." />
        <div style={{ borderTop: "2px solid var(--ink)" }}>
          {VARIANTS.map((v) => (
            <Link
              key={v.id}
              to={`/v2/home/${v.id}`}
              style={{
                display: "grid",
                gridTemplateColumns: "72px minmax(0,1fr) minmax(0,1.4fr)",
                gap: 20,
                alignItems: "baseline",
                borderBottom: "1px solid var(--line)",
                padding: "20px 0",
                textDecoration: "none",
                color: "var(--ink)",
              }}
            >
              <span className="mono">{v.id.padStart(2, "0")}</span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(20px,2.2vw,30px)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                {v.name}
              </span>
              <span className="small" style={{ color: "var(--muted)" }}>
                {v.note}
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </V2Layout>
  );
}

export function HomeVariant() {
  const { id = "1" } = useParams();
  const Variant = MAP[id];
  const meta = VARIANTS.find((v) => v.id === id);

  if (!Variant) {
    return (
      <V2Layout>
        <Switcher />
        <Section>
          <h1>Variant not found</h1>
        </Section>
      </V2Layout>
    );
  }

  return (
    <V2Layout>
      <Helmet>
        <title>{`Zenith — Homepage variant ${id}: ${meta?.name ?? ""}`}</title>
        <meta name="description" content={meta?.note ?? "Zenith homepage design direction."} />
      </Helmet>
      <Switcher current={id} />
      <Variant />
    </V2Layout>
  );
}

/** Promoted homepage — full-bleed "Type on Image" direction. */
export function PromotedHome() {
  return (
    <V2Layout>
      <Helmet>
        <title>Zenith — Capital markets and advisory</title>
        <meta
          name="description"
          content="Zenith arranges financeable transactions for founders, funds and financiers. Hong Kong, Dubai and New York."
        />
      </Helmet>
      <Home3 />
    </V2Layout>
  );
}
