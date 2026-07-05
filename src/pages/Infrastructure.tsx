import { IndustryPage } from "@/components/IndustryPage";

export default function Infrastructure() {
  return (
    <IndustryPage
      title="Infrastructure"
      subhead="Financial structuring for construction, project, and asset-based businesses."
      body="Infrastructure and project-based businesses need financing structured around long asset lives and long-term contracts, not standard corporate finance. We build models and capital strategies that match how these businesses actually operate."
      whatWeHandle={[
        "Project finance modeling",
        "Construction and asset-based capital structuring",
        "Long-term contract and revenue modeling",
        "Capital raising for infrastructure projects",
      ]}
      statLabels={["Projects Financed", "Capital Raised", "Clients Served"]}
      heroImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Large-scale infrastructure construction site"
      midImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
      midImageAlt="Bridge and civil infrastructure at dusk"
    />
  );
}
