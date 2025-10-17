import { Card } from "../ui/Card";
import type { Industry } from "../../content/site-content";
import { getIndustryImage } from "../../utils/industryImages";

interface IndustryCardProps {
  industry: Industry;
}

export const IndustryCard: React.FC<IndustryCardProps> = ({ industry }) => {
  const imageUrl = getIndustryImage(industry.id);

  return (
    <Card hoverable>
      <div className="h-full flex flex-col">
        <div className="w-full h-48 mb-4 rounded-lg bg-gray-100 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={industry.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              {industry.name}
            </div>
          )}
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
