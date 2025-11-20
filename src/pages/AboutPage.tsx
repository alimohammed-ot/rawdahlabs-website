import { Layout } from "../components/layout/Layout";
import { aboutContent } from "../content/about-content";
import { Check, Target, Users, Shield, Lightbulb } from "lucide-react";
import { ScrollReveal } from "../components/effects/ScrollReveal";

const valueIcons = [Target, Users, Shield, Lightbulb];

export const AboutPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden -mt-20 pt-20">
        <div className="absolute inset-0 bg-cyber-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_70%)]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <h1 className="mb-6 font-display font-bold text-4xl md:text-6xl text-white tracking-tight">
            {aboutContent.hero.title}
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-400 leading-relaxed">
            {aboutContent.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-cyber-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                {aboutContent.mission.title}
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {aboutContent.mission.paragraphs.map((paragraph, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-cyber-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                {aboutContent.values.title}
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aboutContent.values.items.map((value, index) => {
              const Icon = valueIcons[index % valueIcons.length];
              return (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="glass-card p-8 rounded-xl hover:-translate-y-2 transition-transform duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {value.title}
                      </h3>
                    </div>
                    <p className="text-base text-gray-400">{value.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 bg-cyber-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                {aboutContent.approach.title}
              </h2>
              <p className="max-w-3xl mx-auto text-lg text-gray-400">
                {aboutContent.approach.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {aboutContent.approach.principles.map((principle, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="glass-card p-8 rounded-xl hover:-translate-y-2 transition-transform duration-300">
                  <h3 className="mb-3 text-xl font-bold text-white">
                    {principle.title}
                  </h3>
                  <p className="text-base text-gray-400">{principle.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision 2030 Section */}
      <section className="py-24 bg-cyber-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                {aboutContent.vision2030.title}
              </h2>
              <p className="text-lg text-gray-400">
                {aboutContent.vision2030.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-4 mt-12">
            {aboutContent.vision2030.contributions.map((contribution, index) => (
              <ScrollReveal key={index} delay={index * 80}>
                <div className="flex items-start gap-4 max-w-2xl mx-auto group">
                  <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 group-hover:bg-neon-green/20 group-hover:border-neon-green/50 transition-colors">
                    <Check size={14} className="text-cyan-400 group-hover:text-neon-green transition-colors" />
                  </div>
                  <p className="text-lg text-gray-300 group-hover:text-white transition-colors">
                    {contribution}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
