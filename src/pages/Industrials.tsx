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
    />
  );
}
