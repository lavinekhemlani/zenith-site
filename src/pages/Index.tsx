import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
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
        <title>Zenith | Financial Infrastructure That Scales With You</title>
        <meta
          name="description"
          content="From seed round to 9-figure exits — without anxiety. Zenith provides fractional CFOs, financial strategy, and capital advisory for founders who need investor-ready financials, fast."
        />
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
