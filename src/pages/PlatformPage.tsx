import { Layout } from "../components/layout/Layout";
import { Section, SectionTitle } from "../components/ui/Section";
import { Card } from "../components/ui/Card";
import { platformDetailsContent } from "../content/platform-content";

export const PlatformPage: React.FC = () => {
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
            {platformDetailsContent.hero.title}
          </h1>
          <p className="mb-4 text-lg md:text-xl text-white">
            {platformDetailsContent.hero.subtitle}
          </p>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-300">
            {platformDetailsContent.hero.description}
          </p>
        </div>
      </section>

      <Section bg="white">
        {platformDetailsContent.features.map((feature, index) => (
          <div
            key={feature.id}
            className={`mb-16 ${
              index !== platformDetailsContent.features.length - 1
                ? "pb-16 border-b border-gray-200"
                : ""
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="mb-4 text-2xl md:text-3xl font-bold text-primary-navy">
                  {feature.title}
                </h2>
                <p className="mb-6 text-lg text-gray-600">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-base text-gray-600"
                    >
                      <span className="text-saudi-green">•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg flex items-center justify-center bg-gray-100 min-h-[300px]">
                <div className="text-xl text-gray-500">
                  Feature Visualization
                </div>
              </div>
            </div>
          </div>
        ))}
      </Section>

      <Section bg="gray">
        <SectionTitle centered>
          {platformDetailsContent.deployment.title}
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platformDetailsContent.deployment.options.map((option, index) => (
            <Card key={index}>
              <h3 className="mb-3 text-xl font-semibold text-primary-navy">
                {option.name}
              </h3>
              <p className="text-base text-gray-600">{option.description}</p>
            </Card>
          ))}
        </div>
      </Section>
    </Layout>
  );
};
