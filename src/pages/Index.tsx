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
