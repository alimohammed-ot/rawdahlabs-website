import { Card } from "../ui/Card";
import { Eye, AlertTriangle, Brain, Zap } from "lucide-react";
import type { Capability } from "../../content/site-content";

interface CapabilityCardProps {
  capability: Capability;
}

const getCapabilityIcon = (capabilityId: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    "asset-visibility": <Eye size={32} />,
    "threat-detection": <AlertTriangle size={32} />,
    "intelligence-analytics": <Brain size={32} />,
    "response-services": <Zap size={32} />,
  };
  return iconMap[capabilityId] || null;
};

export const CapabilityCard: React.FC<CapabilityCardProps> = ({
  capability,
}) => {
  const icon = getCapabilityIcon(capability.id);

  return (
    <Card hoverable>
      <div className="h-full flex flex-col">
        <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-lg bg-cyber-teal/20 text-cyber-teal">
          {icon}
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
