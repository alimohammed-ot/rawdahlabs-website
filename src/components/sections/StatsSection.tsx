import { stats } from "../../content/site-content";
import { ScrollReveal } from "../effects/ScrollReveal";

export const StatsSection: React.FC = () => {
  return (
    <section className="py-24 relative bg-cyber-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Trusted Across Saudi Arabia
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass-card p-8 rounded-2xl text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="mb-4 text-neon-blue font-mono text-sm tracking-wider uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                  {stat.label}
                </div>
                <div className="mb-4 text-4xl md:text-5xl font-bold text-white group-hover:text-glow transition-all">
                  {stat.value}
                </div>
                <div className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {stat.description}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
