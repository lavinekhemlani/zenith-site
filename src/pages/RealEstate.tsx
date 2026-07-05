import { IndustryPage } from "@/components/IndustryPage";

export default function RealEstate() {
  return (
    <IndustryPage
      title="Real Estate"
      subhead="Financial structuring for real estate transactions, development, and portfolios."
      body="Real estate finance requires its own discipline, from underwriting to capital stacks to hold-period modeling. We support owners, operators, and developers through acquisition, financing, and disposition."
      whatWeHandle={[
        "Real estate financial modeling and underwriting",
        "Capital stack structuring",
        "Acquisition and disposition support",
        "Portfolio-level financial reporting",
      ]}
      statLabels={["Transactions Supported", "Capital Raised", "Clients Served"]}
    />
  );
}
