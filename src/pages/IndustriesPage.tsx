import { Layout } from "../components/layout/Layout";
import { Section } from "../components/ui/Section";
import { Card } from "../components/ui/Card";
import { industriesContent } from "../content/industries-content";
import { getIndustryImage } from "../utils/industryImages";

export const IndustriesPage: React.FC = () => {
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
            {industriesContent.hero.title}
          </h1>
          <p className="mb-4 text-lg md:text-xl text-white">
            {industriesContent.hero.subtitle}
          </p>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-300">
            {industriesContent.hero.description}
          </p>
        </div>
      </section>

      <Section bg="white">
        <div className="space-y-24">
          {industriesContent.sectors.map((sector, index) => (
            <div key={sector.id} id={sector.id}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="rounded-lg overflow-hidden bg-gray-100 order-2 lg:order-1">
                  {getIndustryImage(sector.name) ? (
                    <img
                      src={getIndustryImage(sector.name)}
                      alt={sector.name}
                      className="w-full h-full object-cover min-h-[400px]"
                    />
                  ) : (
                    <div className="w-full min-h-[400px] flex items-center justify-center text-gray-500">
                      {sector.name}
                    </div>
                  )}
                </div>
                <div className="order-1 lg:order-2">
                  <div className="mb-2 text-sm font-semibold text-saudi-green uppercase tracking-wider">
                    {sector.tagline}
                  </div>

                  <h2 className="mb-4 text-2xl md:text-3xl font-bold text-primary-navy">
                    {sector.name}
                  </h2>

                  <p className="mb-8 text-lg text-gray-600">
                    {sector.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <h3 className="mb-3 text-lg font-semibold text-primary-navy">
                        Key Challenges
                      </h3>
                      <ul className="space-y-2">
                        {sector.challenges.map((challenge, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-base text-gray-600"
                          >
                            <span className="text-alert-red">•</span>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </Card>

                    <Card>
                      <h3 className="mb-3 text-lg font-semibold text-primary-navy">
                        Our Solutions
                      </h3>
                      <ul className="space-y-2">
                        {sector.solutions.map((solution, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-base text-gray-600"
                          >
                            <span className="text-saudi-green">•</span>
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </div>
              </div>

              {index < industriesContent.sectors.length - 1 && (
                <div className="mt-24 border-b border-gray-200" />
              )}
            </div>
          ))}
        </div>
      </Section>
    </Layout>
  );
};
