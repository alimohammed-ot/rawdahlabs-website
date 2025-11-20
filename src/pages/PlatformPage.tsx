import { Layout } from "../components/layout/Layout";
import { platformDetailsContent } from "../content/platform-content";
import { ScrollReveal } from "../components/effects/ScrollReveal";
import { Shield, Activity, Brain, Zap, Server, Network, Eye, AlertCircle } from "lucide-react";

const featureIcons = [Shield, Activity, Brain, Zap];

// Visualization components for each feature
const AssetVisibilityViz = () => (
  <div className="relative w-full h-full flex items-center justify-center p-8">
    <div className="relative">
      {/* Central node */}
      <div className="w-20 h-20 rounded-full bg-cyan-500/20 border-2 border-cyan-500 flex items-center justify-center animate-pulse">
        <Server size={32} className="text-cyan-400" />
      </div>
      
      {/* Surrounding nodes */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * 60) * (Math.PI / 180);
        const x = Math.cos(angle) * 80;
        const y = Math.sin(angle) * 80;
        return (
          <div
            key={i}
            className="absolute w-12 h-12 rounded-full bg-neon-blue/10 border border-neon-blue/50 flex items-center justify-center"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: 'translate(-50%, -50%)',
              animation: `pulse 2s ease-in-out ${i * 0.2}s infinite`,
            }}
          >
            <Eye size={16} className="text-neon-blue" />
          </div>
        );
      })}
      
      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: 'translate(-50%, -50%)', left: '50%', top: '50%' }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * 60) * (Math.PI / 180);
          const x = Math.cos(angle) * 80;
          const y = Math.sin(angle) * 80;
          return (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={x}
              y2={y}
              stroke="rgba(0, 240, 255, 0.2)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          );
        })}
      </svg>
    </div>
  </div>
);

const ThreatDetectionViz = () => (
  <div className="relative w-full h-full flex items-center justify-center p-8">
    <div className="relative w-64 h-64">
      {/* Radar circles */}
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-full border border-cyan-500/30"
          style={{
            animation: `ping ${3 + i}s cubic-bezier(0, 0, 0.2, 1) infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
      
      {/* Center shield */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-500 flex items-center justify-center">
          <Shield size={28} className="text-cyan-400" />
        </div>
      </div>
      
      {/* Threat indicators */}
      {[0, 1, 2].map((i) => {
        const angle = (i * 120 + 30) * (Math.PI / 180);
        const radius = 100;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <div
            key={i}
            className="absolute w-8 h-8 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: 'translate(-50%, -50%)',
              animation: `pulse 1.5s ease-in-out ${i * 0.3}s infinite`,
            }}
          >
            <AlertCircle size={16} className="text-red-400" />
          </div>
        );
      })}
    </div>
  </div>
);

const IntelligenceViz = () => (
  <div className="relative w-full h-full flex items-center justify-center p-8">
    <div className="relative w-64 h-64">
      {/* Brain network */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Brain size={64} className="text-cyan-500/30" />
      </div>
      
      {/* Data nodes */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i * 45) * (Math.PI / 180);
        const radius = 90;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-neon-green"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: 'translate(-50%, -50%)',
              animation: `pulse 2s ease-in-out ${i * 0.2}s infinite`,
              boxShadow: '0 0 10px rgba(0, 255, 148, 0.5)',
            }}
          />
        );
      })}
      
      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 240, 255, 0)" />
            <stop offset="50%" stopColor="rgba(0, 240, 255, 0.3)" />
            <stop offset="100%" stopColor="rgba(0, 240, 255, 0)" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => {
          const angle1 = (i * 90) * (Math.PI / 180);
          const angle2 = ((i + 2) * 90) * (Math.PI / 180);
          const radius = 90;
          const x1 = Math.cos(angle1) * radius + 128;
          const y1 = Math.sin(angle1) * radius + 128;
          const x2 = Math.cos(angle2) * radius + 128;
          const y2 = Math.sin(angle2) * radius + 128;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#lineGradient)"
              strokeWidth="1"
            />
          );
        })}
      </svg>
    </div>
  </div>
);

const ResponseViz = () => (
  <div className="relative w-full h-full flex items-center justify-center p-8">
    <div className="relative w-64 h-64">
      {/* Central response hub */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-neon-green/20 border-2 border-neon-green flex items-center justify-center animate-pulse">
          <Zap size={32} className="text-neon-green" />
        </div>
      </div>
      
      {/* Response waves */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-full border-2 border-neon-green/30"
          style={{
            animation: `ping ${2 + i * 0.5}s cubic-bezier(0, 0, 0.2, 1) infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
      
      {/* Network nodes */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i * 90) * (Math.PI / 180);
        const radius = 100;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <div
            key={i}
            className="absolute w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: 'translate(-50%, -50%)',
              animation: `pulse 2s ease-in-out ${i * 0.4}s infinite`,
            }}
          >
            <Network size={16} className="text-cyan-400" />
          </div>
        );
      })}
    </div>
  </div>
);

const visualizations = [AssetVisibilityViz, ThreatDetectionViz, IntelligenceViz, ResponseViz];

export const PlatformPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden -mt-20 pt-20">
        <div className="absolute inset-0 bg-cyber-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_70%)]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm">
            <span className="text-neon-blue text-sm font-medium tracking-wider uppercase">
              Enterprise Platform
            </span>
          </div>

          <h1 className="mb-6 font-display font-bold text-4xl md:text-6xl text-white tracking-tight">
            {platformDetailsContent.hero.title}
          </h1>
          <p className="mb-4 text-xl md:text-2xl text-cyan-300 max-w-3xl mx-auto">
            {platformDetailsContent.hero.subtitle}
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed">
            {platformDetailsContent.hero.description}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-cyber-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {platformDetailsContent.features.map((feature, index) => {
            const Icon = featureIcons[index % featureIcons.length];
            const Visualization = visualizations[index % visualizations.length];
            return (
              <ScrollReveal key={feature.id} delay={index * 100}>
                <div className={`mb-16 ${index !== platformDetailsContent.features.length - 1 ? "pb-16 border-b border-white/5" : ""}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                          <Icon size={32} />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                          {feature.title}
                        </h2>
                      </div>
                      <p className="mb-6 text-lg text-gray-400 leading-relaxed">
                        {feature.description}
                      </p>
                      <ul className="space-y-3">
                        {feature.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-base text-gray-300">
                            <span className="text-neon-blue mt-1">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="glass-card rounded-xl flex items-center justify-center min-h-[400px] border border-white/5 overflow-hidden">
                      <Visualization />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Deployment Options */}
      <section className="py-24 bg-cyber-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                {platformDetailsContent.deployment.title}
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {platformDetailsContent.deployment.options.map((option, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                  <h3 className="mb-3 text-xl font-bold text-white">
                    {option.name}
                  </h3>
                  <p className="text-base text-gray-400">{option.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
