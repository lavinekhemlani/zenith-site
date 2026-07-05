import { IndustryPage } from "@/components/IndustryPage";

export default function Fintech() {
  return (
    <IndustryPage
      title="Fintech"
      subhead="Financial strategy for businesses built on payments, lending, and financial infrastructure."
      body="Fintech businesses need finance teams who understand the mechanics of the business itself, not just the accounting. We work with payments, lending, and financial infrastructure companies to build models that reflect how the business actually makes money."
      whatWeHandle={[
        "Payments and transaction economics modeling",
        "Lending book and credit risk financial structuring",
        "Regulatory and compliance-aware financial reporting",
        "Capital raising for fintech businesses",
      ]}
      statLabels={["Clients Served", "Capital Raised", "Successful Raises"]}
    />
  );
}
