import { Navigate, useParams } from "react-router-dom";
import { AnswerBlock, Section, SectionHead, ToBeSupplied, TombstoneGrid } from "@/v2/components/kit";
import { CTASection, FaqList, LinkRows, PageHero, V2Page } from "@/v2/components/pagekit";
import { INDUSTRY_IMAGE, industryContentBySlug } from "@/v2/data/industries-content";
import { serviceBySlug } from "@/v2/data/taxonomy";
import { tombstonesByIndustry } from "@/v2/data/content";

export default function IndustryPage() {
  const { slug = "" } = useParams();
  const industry = industryContentBySlug(slug);
  if (!industry) return <Navigate to="/v2/industries" replace />;

  return (
    <V2Page title={`${industry.name} | Zenith`} description={industry.thesis}>
      <PageHero
        eyebrow="Sector"
        title={industry.thesis}
        lede={industry.name}
        image={INDUSTRY_IMAGE[industry.slug]}
        crumbs={[
          { to: "/v2", label: "Zenith" },
          { to: "/v2/industries", label: "Industries" },
        ]}
      />

      <Section>
        <SectionHead title="Our view" />
        {industry.pov_body.length === 0 ? (
          <ToBeSupplied label="Sector POV" />
        ) : (
          <div style={{ display: "grid", gap: 24, maxWidth: "68ch" }}>
            <AnswerBlock>{industry.pov_body[0]}</AnswerBlock>
            {industry.pov_body.slice(1).map((p) => (
              <p key={p} className="small" style={{ color: "var(--ink-80)" }}>
                {p}
              </p>
            ))}
          </div>
        )}
      </Section>

      <Section tone="band">
        <SectionHead title="How we work here" support="Services that route into this sector." />
        <LinkRows
          items={industry.service_routes.map((r) => {
            const s = serviceBySlug(r.service);
            return { to: s?.path ?? "/v2", name: s?.name ?? r.service, detail: r.detail };
          })}
        />
      </Section>

      <Section>
        <SectionHead title="Selected transactions" support="Tagged to this sector." />
        <TombstoneGrid items={tombstonesByIndustry(industry.slug, 3)} empty="Transaction record" />
      </Section>

      <Section tone="band">
        <SectionHead title="Questions we are asked" />
        <FaqList faq={industry.faq} />
      </Section>

      <CTASection />
    </V2Page>
  );
}
