import { Section, SectionTitle } from "../ui/Section";
import { whyRawdahLabs } from "../../content/site-content";
import { Check } from "lucide-react";

export const WhyRawdahSection: React.FC = () => {
  return (
    <Section bg="gray">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-lg flex items-center justify-center bg-gray-200 min-h-[400px]">
          <div className="text-3xl text-gray-500">Image Placeholder</div>
        </div>

        <div>
          <SectionTitle>
            Built for Saudi Arabia, Engineered for Excellence
          </SectionTitle>

          <div className="space-y-4">
            {whyRawdahLabs.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0 text-saudi-green">
                  <Check size={24} />
                </div>
                <p className="text-lg text-gray-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
