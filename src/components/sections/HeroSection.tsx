import { siteContent } from "../../content/site-content";
import { ChevronDown } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0A1828 0%, #06111D 100%)",
      }}
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-primary-navy via-dark-navy to-primary-navy -mt-20 pt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="mb-6 font-bold leading-tight text-5xl md:text-6xl lg:text-7xl text-white">
          {siteContent.hero.title}
        </h1>

        <p className="mb-12 max-w-3xl mx-auto text-lg md:text-xl text-gray-200">
          {siteContent.hero.subtitle}
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <ChevronDown size={32} className="text-white" />
      </div>
    </section>
  );
};
