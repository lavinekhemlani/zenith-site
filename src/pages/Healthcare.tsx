import { IndustryPage } from "@/components/IndustryPage";

export default function Healthcare() {
  return (
    <IndustryPage
      title="Healthcare"
      subhead="Financial strategy for practices and wellness businesses ready to grow."
      body="Running a healthcare practice means managing patient care and business operations at the same time. We bring the financial discipline that lets practice owners see their real margins, plan multi-location growth, and prepare for an eventual sale, without stepping away from patients to do it."
      whatWeHandle={[
        "Multi-location financial consolidation",
        "Practice-level profitability and margin analysis",
        "Patient acquisition cost and retention economics",
        "Staffing and payroll cost structure",
        "Exit and acquisition readiness for practice owners",
      ]}
      statLabels={["Practices Served", "Capital Raised", "Successful Exits"]}
      heroImage="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Modern healthcare practice interior"
      midImage="https://images.unsplash.com/photo-1587351021355-a479a299d2f9?auto=format&fit=crop&w=2000&q=80"
      midImageAlt="Clinician reviewing patient care metrics"
    />
  );
}
