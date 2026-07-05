import { IndustryPage } from "@/components/IndustryPage";

export default function Consumer() {
  return (
    <IndustryPage
      title="Consumer"
      subhead="Financial infrastructure for consumer brands and direct-to-consumer businesses."
      body="Consumer businesses live and die by unit economics, inventory discipline, and customer acquisition efficiency. We help brands understand exactly where their margin comes from and how to scale it profitably."
      whatWeHandle={[
        "Unit economics and contribution margin analysis",
        "Inventory and working capital management",
        "Customer acquisition cost and lifetime value modeling",
        "Channel-specific financial reporting (DTC, wholesale, marketplace)",
      ]}
      statLabels={["Brands Served", "Capital Raised", "Average Margin Improvement"]}
      statValues={["XXX+", "$XXXM+", "XX%"]}
      heroImage="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Consumer retail and lifestyle brand imagery"
      midImage="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=80"
      midImageAlt="Consumer retail storefront"
      caseStudies={[
        { metric: "30M", description: "Helped a consumer brand raise 30M to date through a restructuring process." },
        { metric: "Scale", description: "Helped a consumer brand scale through growth strategy and financial planning." },
      ]}
    />
  );
}
