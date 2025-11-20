import { useState, useEffect } from "react";
import { siteContent } from "../../content/site-content";
import { ChevronDown } from "lucide-react";

export const HeroSection: React.FC = () => {
  const [typedText, setTypedText] = useState("");
  const fullText = "Cybersecurity";
  
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden -mt-20 pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-cyber-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_70%)]"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        
        {/* Animated circles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm animate-fade-in">
          <span className="text-neon-blue text-sm font-medium tracking-wider uppercase">
            Securing Saudi Arabia's Future
          </span>
        </div>

        <h1 className="mb-8 font-display font-bold leading-tight text-5xl md:text-7xl lg:text-8xl text-white tracking-tight animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Industrial <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 text-glow inline-block">
            {typedText}
            <span className="animate-pulse">|</span>
          </span>
        </h1>

        <p className="mb-12 max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {siteContent.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a
            href="/contact"
            className="group w-full sm:w-auto px-8 py-4 bg-neon-blue text-cyber-black font-bold rounded-lg hover:bg-cyan-400 transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:scale-105 transform"
          >
            <span className="flex items-center justify-center gap-2">
              Request Demo
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </a>
          <a
            href="/platform"
            className="group w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white font-medium rounded-lg hover:bg-white/5 transition-all hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
          >
            Explore Platform
          </a>
        </div>

        {/* Floating stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="glass-card p-4 rounded-lg hover:scale-105 transition-transform">
            <div className="text-2xl font-bold text-neon-blue mb-1">24/7</div>
            <div className="text-xs text-gray-400">Monitoring</div>
          </div>
          <div className="glass-card p-4 rounded-lg hover:scale-105 transition-transform">
            <div className="text-2xl font-bold text-neon-green mb-1">100%</div>
            <div className="text-xs text-gray-400">Saudi Made</div>
          </div>
          <div className="glass-card p-4 rounded-lg hover:scale-105 transition-transform">
            <div className="text-2xl font-bold text-cyan-400 mb-1">6+</div>
            <div className="text-xs text-gray-400">Industries</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-cyan-500/50" />
      </div>
    </section>
  );
};
