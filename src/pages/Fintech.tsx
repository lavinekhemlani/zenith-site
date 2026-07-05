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
      heroImage="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Fintech payments and financial technology"
      midImage="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=2000&q=80"
      midImageAlt="Financial data and payments infrastructure"
      caseStudies={[
        { metric: "2.5M", description: "Helped a fintech company raise 2.5M in seed equity." },
        { metric: "Debt", description: "Helped a non-banking financial institution raise debt financing to support its lending operations." },
      ]}
    />
  );
}
