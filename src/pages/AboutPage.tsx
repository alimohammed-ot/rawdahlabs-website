import { Layout } from "../components/layout/Layout";
import { Section, SectionTitle } from "../components/ui/Section";
import { Card } from "../components/ui/Card";
import { aboutContent } from "../content/about-content";
import { Check } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <Layout>
      <section
        className="py-24 -mt-20 pt-44"
        style={{
          background:
            "linear-gradient(135deg, #0A1828 0%, #051018 50%, #0A1828 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 font-bold text-4xl md:text-5xl text-white">
            {aboutContent.hero.title}
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-white">
            {aboutContent.hero.subtitle}
          </p>
        </div>
      </section>

      <Section bg="white">
        <div className="max-w-4xl mx-auto">
          <SectionTitle centered>{aboutContent.mission.title}</SectionTitle>

          <div className="space-y-6">
            {aboutContent.mission.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="gray">
        <SectionTitle centered>{aboutContent.values.title}</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {aboutContent.values.items.map((value, index) => (
            <Card key={index}>
              <h3 className="mb-3 text-xl font-semibold text-primary-navy">
                {value.title}
              </h3>
              <p className="text-base text-gray-600">{value.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="white">
        <SectionTitle centered>{aboutContent.approach.title}</SectionTitle>

        <p className="text-center max-w-3xl mx-auto mb-12 text-lg text-gray-600">
          {aboutContent.approach.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {aboutContent.approach.principles.map((principle, index) => (
            <Card key={index}>
              <h3 className="mb-3 text-xl font-semibold text-primary-navy">
                {principle.title}
              </h3>
              <p className="text-base text-gray-600">{principle.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="gray">
        <div className="max-w-4xl mx-auto">
          <SectionTitle centered>{aboutContent.vision2030.title}</SectionTitle>

          <p className="text-center mb-12 text-lg text-gray-600">
            {aboutContent.vision2030.description}
          </p>

          <div className="space-y-4">
            {aboutContent.vision2030.contributions.map(
              (contribution, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 max-w-2xl mx-auto"
                >
                  <div className="mt-1 flex-shrink-0 text-saudi-green">
                    <Check size={24} />
                  </div>
                  <p className="text-lg text-gray-600">{contribution}</p>
                </div>
              )
            )}
          </div>
        </div>
      </Section>
    </Layout>
  );
};
