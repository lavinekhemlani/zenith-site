import { IndustryPage } from "@/components/IndustryPage";

export default function Industrials() {
  return (
    <IndustryPage
      title="Industrials"
      subhead="Financial strategy for manufacturing, production, and industrial operations."
      body="Industrial businesses run on margin discipline, capital intensity, and operational complexity. We help management teams get clear visibility into unit economics, capital planning, and growth financing."
      whatWeHandle={[
        "Unit economics and margin analysis",
        "Capital expenditure planning",
        "Working capital optimization",
        "Manufacturing and production financial modeling",
        "Growth and expansion financing",
      ]}
      statLabels={["Clients Served", "Capital Raised", "Average Margin Improvement"]}
      statValues={["XXX+", "$XXXM+", "XX%"]}
      heroImage="https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Industrial manufacturing floor"
      midImage="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=2000&q=80"
      midImageAlt="Heavy machinery in a production facility"
      caseStudies={[
        { metric: "500M", description: "Helped an industrial manufacturer raise 500M in project finance to build a steel production plant." },
        { metric: "200M", description: "Helped a mining and mineral processing company raise 200M in equity." },
      ]}
    />
  );
}
