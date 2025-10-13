import { Card } from "../ui/Card";
import type { Industry } from "../../content/site-content";

interface IndustryCardProps {
  industry: Industry;
}

export const IndustryCard: React.FC<IndustryCardProps> = ({ industry }) => {
  return (
    <Card hoverable>
      <div className="h-full flex flex-col">
        <div className="w-full h-48 mb-4 flex items-center justify-center rounded-lg bg-gray-100">
          <div className="text-center text-2xl text-gray-500">
            {industry.name}
          </div>
        </div>

        <h3 className="mb-3 text-xl font-semibold text-primary-navy">
          {industry.name}
        </h3>

        <p className="flex-grow text-base text-gray-600">
          {industry.description}
        </p>
      </div>
    </Card>
  );
};
