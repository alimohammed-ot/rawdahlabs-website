import { Link } from "react-router-dom";
import { Section, SectionTitle } from "../ui/Section";
import { CapabilityCard } from "../cards/CapabilityCard";
import { platformCapabilities, siteContent } from "../../content/site-content";
import { ArrowRight } from "lucide-react";

export const PlatformOverviewSection: React.FC = () => {
  return (
    <Section bg="gray">
      <SectionTitle centered subtitle={siteContent.platform.subtitle}>
        {siteContent.platform.title}
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {platformCapabilities.map((capability) => (
          <CapabilityCard key={capability.id} capability={capability} />
        ))}
      </div>

      <div className="text-center">
        <Link
          to="/platform"
          className="inline-flex items-center gap-2 text-lg text-saudi-green hover:opacity-80 transition-opacity font-medium"
        >
          Explore the Platform
          <ArrowRight size={20} />
        </Link>
      </div>
    </Section>
  );
};
