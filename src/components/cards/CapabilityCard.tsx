import { Card } from "../ui/Card";
import type { Capability } from "../../content/site-content";

interface CapabilityCardProps {
  capability: Capability;
}

export const CapabilityCard: React.FC<CapabilityCardProps> = ({
  capability,
}) => {
  return (
    <Card hoverable>
      <div className="h-full flex flex-col">
        <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-lg bg-cyber-teal/20">
          <div className="w-8 h-8 rounded bg-cyber-teal" />
        </div>

        <h3 className="mb-3 text-xl font-semibold text-primary-navy">
          {capability.title}
        </h3>

        <p className="flex-grow text-base text-gray-600">
          {capability.description}
        </p>
      </div>
    </Card>
  );
};
