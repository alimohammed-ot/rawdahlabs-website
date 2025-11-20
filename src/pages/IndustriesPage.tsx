import { Layout } from "../components/layout/Layout";
import { industriesContent } from "../content/industries-content";
import { getIndustryImage } from "../utils/industryImages";
import { ScrollReveal } from "../components/effects/ScrollReveal";
import { AlertTriangle, CheckCircle } from "lucide-react";

export const IndustriesPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden -mt-20 pt-20">
        <div className="absolute inset-0 bg-cyber-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_70%)]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <h1 className="mb-6 font-display font-bold text-4xl md:text-6xl text-white tracking-tight">
            {industriesContent.hero.title}
          </h1>
          <p className="mb-4 text-xl md:text-2xl text-cyan-300 max-w-3xl mx-auto">
            {industriesContent.hero.subtitle}
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed">
            {industriesContent.hero.description}
          </p>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-cyber-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {industriesContent.sectors.map((sector, index) => (
              <ScrollReveal key={sector.id} delay={index * 100}>
                <div id={sector.id}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className={`rounded-xl overflow-hidden border border-white/5 ${index % 2 === 0 ? 'order-2 lg:order-1' : 'order-2'}`}>
                      {getIndustryImage(sector.name) ? (
                        <img
                          src={getIndustryImage(sector.name)}
                          alt={sector.name}
                          className="w-full h-full object-cover min-h-[400px]"
                        />
                      ) : (
                        <div className="w-full min-h-[400px] flex items-center justify-center bg-cyber-black text-gray-500">
                          {sector.name}
                        </div>
                      )}
                    </div>
                    
                    <div className={index % 2 === 0 ? 'order-1 lg:order-2' : 'order-1'}>
                      <div className="mb-2 text-sm font-semibold text-neon-blue uppercase tracking-wider">
                        {sector.tagline}
                      </div>

                      <h2 className="mb-4 text-2xl md:text-3xl font-display font-bold text-white">
                        {sector.name}
                      </h2>

                      <p className="mb-8 text-lg text-gray-400 leading-relaxed">
                        {sector.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass-card p-6 rounded-xl">
                          <div className="flex items-center gap-2 mb-4">
                            <AlertTriangle size={20} className="text-red-400" />
                            <h3 className="text-lg font-semibold text-white">
                              Key Challenges
                            </h3>
                          </div>
                          <ul className="space-y-2">
                            {sector.challenges.map((challenge, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-sm text-gray-400"
                              >
                                <span className="text-red-400 mt-1">•</span>
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="glass-card p-6 rounded-xl">
                          <div className="flex items-center gap-2 mb-4">
                            <CheckCircle size={20} className="text-neon-green" />
                            <h3 className="text-lg font-semibold text-white">
                              Our Solutions
                            </h3>
                          </div>
                          <ul className="space-y-2">
                            {sector.solutions.map((solution, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-sm text-gray-400"
                              >
                                <span className="text-neon-green mt-1">•</span>
                                {solution}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {index < industriesContent.sectors.length - 1 && (
                    <div className="mt-24 border-b border-white/5" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
