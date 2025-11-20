import { whyRawdahLabs } from "../../content/site-content";
import { Check, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "../effects/ScrollReveal";

export const WhyRawdahSection: React.FC = () => {
  return (
    <section className="py-10 lg:py-32 bg-cyber-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Saudi Made Badge - Top on Mobile, Left on Desktop */}
          <ScrollReveal direction="left" className="flex justify-center lg:justify-start">
            <div className="relative w-full lg:w-auto max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>
              <div className="relative glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 aspect-square flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 rounded-3xl"></div>
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <ShieldCheck className="w-24 h-24 sm:w-32 sm:h-32 text-cyan-500/20 animate-pulse mb-6" />
                  <div className="text-6xl sm:text-7xl lg:text-7xl font-bold text-white mb-4 tracking-tighter">100%</div>
                  <div className="text-cyan-400 font-mono tracking-[0.2em] text-lg sm:text-xl uppercase bg-cyan-950/30 px-4 py-2 rounded-full border border-cyan-500/20">
                    Saudi Made
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Content Section - Bottom on Mobile, Right on Desktop */}
          <ScrollReveal direction="right">
            <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-8 leading-tight">
                Built for Saudi Arabia, <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 block mt-2">
                  Engineered for Excellence
                </span>
              </h2>

              <div className="space-y-6 mb-10 text-left inline-block w-full">
                {whyRawdahLabs.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 group p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 group-hover:bg-neon-green/20 group-hover:border-neon-green/50 transition-colors">
                      <Check size={14} className="text-cyan-400 group-hover:text-neon-green transition-colors" />
                    </div>
                    <p className="text-lg text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-center lg:justify-start">
                <a
                  href="/about"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/50 text-lg font-medium rounded-lg text-cyan-400 hover:text-white hover:bg-cyan-500/20 transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]"
                >
                  Learn More About Us
                </a>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};
