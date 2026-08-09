import { useParams, Navigate } from "react-router-dom";
import { PILLARS, SERVICES } from "@/v2/data/taxonomy";
import { SERVICE_CONTENT } from "@/v2/data/services-content";
import { INDUSTRY_CONTENT } from "@/v2/data/industries-content";
import { Section, SectionHead, LinkRows as _unused } from "@/v2/components/kit";
import { CTASection, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { IMG } from "@/v2/pages/homes/parts";
import type { PillarSlug } from "@/v2/data/types";

const COPY: Record<PillarSlug, { lede: string; image: string; body: string[] }> = {
  "capital-markets": {
    lede: "Placing debt and equity for companies, platforms and funds — structured first, marketed second.",
    image: IMG.towers,
    body: [
      "Capital markets work at Zenith starts with the structure. Before a lender or an investor sees anything, we establish what can be underwritten: the collateral, the cash flows, the contracts and the downside case.",
      "The process that follows is deliberately narrow. A targeted list of counterparties whose mandate already fits the transaction beats a broad circulation every time, and it protects the company's position in the market.",
    ],
  },
  advisory: {
    lede: "Running the office of the CFO — models, reporting, diligence and the operators who own the outcome.",
    image: IMG.desk,
    body: [
      "Advisory work is what makes a company financeable. Numbers that close on time, a model that reconciles, a data room that answers questions before they are asked.",
      "Every engagement is scoped to a defined outcome with a handover at the end. We are not trying to be permanent.",
    ],
  },
};

export default function PillarPage({ pillar }: { pillar: PillarSlug }) {
  const meta = PILLARS[pillar];
  const copy = COPY[pillar];
  const services = SERVICES.filter((s) => s.pillar === pillar);
  const industries = INDUSTRY_CONTENT.filter((i) =>
    i.service_routes.some((r) => services.some((s) => s.slug === r.service)),
  );

  return (
    <V2Page title={`${meta.name} | Zenith`} description={copy.lede}>
      <PageHero eyebrow="Practice" title={meta.name} lede={copy.lede} image={copy.image} />

      <Section>
        <div style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          {copy.body.map((p) => (
            <p key={p} className="lede" style={{ maxWidth: "56ch" }}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      <Section tone="band">
        <SectionHead title="Services" support={meta.blurb} />
        <LinkRows
          items={services.map((s, idx) => ({
            to: s.path,
            name: s.name,
            detail: s.oneLine,
            index: String(idx + 1).padStart(2, "0"),
          }))}
        />
      </Section>

      <Section>
        <SectionHead title="Where this applies" support="Sectors where these mandates recur." />
        <LinkRows items={industries.map((i) => ({ to: `/v2/industries/${i.slug}`, name: i.name, detail: i.thesis }))} />
      </Section>

      <CTASection />
    </V2Page>
  );
}

export function ServicePillarRedirect() {
  const { slug } = useParams();
  const service = SERVICE_CONTENT.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/v2" replace />;
  return <Navigate to={`/v2/${service.pillar}/${service.slug}`} replace />;
}

export { _unused };
