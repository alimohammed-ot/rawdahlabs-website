import { Link } from "react-router-dom";
import { platformCapabilities, siteContent } from "../../content/site-content";
import { ArrowRight, Shield, Activity, Brain, Zap } from "lucide-react";
import { ScrollReveal } from "../effects/ScrollReveal";

const icons = {
  "asset-visibility": Shield,
  "threat-detection": Activity,
  "intelligence-analytics": Brain,
  "response-services": Zap,
};

export const PlatformOverviewSection: React.FC = () => {
  return (
    <section className="py-24 bg-cyber-dark relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              {siteContent.platform.title}
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              {siteContent.platform.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {platformCapabilities.map((capability, index) => {
            const Icon = icons[capability.id as keyof typeof icons] || Shield;
            return (
              <ScrollReveal key={capability.id} delay={index * 100} direction="up">
                <div className="glass-panel p-8 rounded-xl border-l-4 border-l-cyan-500 hover:border-l-neon-green transition-all group hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                  <div className="flex items-start gap-6">
                    <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:text-neon-green group-hover:bg-neon-green/10 transition-colors group-hover:scale-110 transform duration-300">
                      <Icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {capability.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {capability.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={400}>
          <div className="text-center">
            <Link
              to="/platform"
              className="inline-flex items-center gap-2 text-lg text-neon-blue hover:text-cyan-300 transition-colors font-medium group"
            >
              Explore the Platform
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
