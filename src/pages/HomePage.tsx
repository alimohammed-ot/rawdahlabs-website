import { Layout } from "../components/layout/Layout";
import { HeroSection } from "../components/sections/HeroSection";
import { StatsSection } from "../components/sections/StatsSection";
import { PlatformOverviewSection } from "../components/sections/PlatformOverviewSection";
import { IndustriesSection } from "../components/sections/IndustriesSection";
import { WhyRawdahSection } from "../components/sections/WhyRawdahSection";

export const HomePage: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <PlatformOverviewSection />
      <IndustriesSection />
      {/* <WhyRawdahSection /> */}
    </Layout>
  );
};
