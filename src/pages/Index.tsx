import { Layout } from "@/components/Layout";
import { Helmet } from "react-helmet-async";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { ProblemsSection } from "@/components/sections/ProblemsSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { AssociatesSection } from "@/components/sections/AssociatesSection";
import { CTASection } from "@/components/sections/CTASection";

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>Zenith | Transaction Advisory & Fractional CFO for Growth-Stage Companies</title>
        <meta name="description" content="Capital and transaction advisory for US founders — equity raises, credit, and M&A exits. Diligence-ready financials and industry-matched CFOs for growth-stage companies." />
        <meta name="keywords" content="transaction advisory, M&A advisory, fundraising advisory, due diligence preparation, fractional CFO, CFO services, life sciences CFO, US" />
      </Helmet>
      <HeroSection />
      <ServicesPreview />
      <ProblemsSection />
      <ComparisonSection />
      <TestimonialsSection />
      <TeamPreview />
      <AssociatesSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
