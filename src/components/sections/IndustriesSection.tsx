import { industries } from "../../content/site-content";
import { Factory, Zap, Droplets, Cpu, Building2, Plane } from "lucide-react";
import { ScrollReveal } from "../effects/ScrollReveal";

const icons = {
  "oil-gas": Factory,
  "electric-utilities": Zap,
  "water-systems": Droplets,
  "manufacturing": Cpu,
  "government-defense": Building2,
  "transportation": Plane,
};

export const IndustriesSection: React.FC = () => {
  return (
    <section className="py-24 bg-cyber-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Protecting Critical Infrastructure
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((industry, index) => {
            const Icon = icons[industry.id as keyof typeof icons] || Building2;
            return (
              <ScrollReveal key={industry.id} delay={index * 80} direction="up">
                <div className="group relative overflow-hidden rounded-xl bg-[#0A0A0F] border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(0,240,255,0.15)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="p-8 relative z-10">
                    <div className="mb-6 inline-flex p-3 rounded-lg bg-[#1A1A24] text-cyan-400 group-hover:text-neon-green group-hover:scale-110 transition-all">
                      <Icon size={32} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                      {industry.name}
                    </h3>
                    
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
