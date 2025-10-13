import { Section, SectionTitle } from "../ui/Section";
import { IndustryCard } from "../cards/IndustryCard";
import { industries } from "../../content/site-content";

export const IndustriesSection: React.FC = () => {
  return (
    <Section bg="white">
      <SectionTitle centered>
        Protecting Critical Infrastructure Across the Kingdom
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {industries.map((industry) => (
          <IndustryCard key={industry.id} industry={industry} />
        ))}
      </div>
    </Section>
  );
};
