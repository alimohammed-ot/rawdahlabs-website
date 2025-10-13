import { Section, SectionTitle } from "../ui/Section";
import { StatCard } from "../cards/StatCard";
import { stats } from "../../content/site-content";

export const StatsSection: React.FC = () => {
  return (
    <Section bg="white">
      <SectionTitle centered>
        Trusted Across Saudi Arabia and the MENA Region
      </SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            description={stat.description}
          />
        ))}
      </div>
    </Section>
  );
};
