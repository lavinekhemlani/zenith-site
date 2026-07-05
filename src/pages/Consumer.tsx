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
    />
  );
}
