import { Layout } from "../components/layout/Layout";
import { siteContent } from "../content/site-content";
import { Mail, Phone, MapPin } from "lucide-react";
import { ScrollReveal } from "../components/effects/ScrollReveal";

export const ContactPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden -mt-20 pt-20">
        <div className="absolute inset-0 bg-cyber-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.1)_0%,transparent_70%)]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
          <h1 className="mb-6 font-display font-bold text-4xl md:text-6xl text-white tracking-tight">
            Get in Touch
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-400 leading-relaxed">
            Have questions about protecting your critical infrastructure? Our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-cyber-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Contact Information
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 group">
                <div className="inline-flex p-4 rounded-full bg-cyan-500/10 text-cyan-400 mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <MapPin size={32} />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  Office Location
                </h3>
                <p className="text-base text-gray-400">
                  {siteContent.company.location}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 group">
                <div className="inline-flex p-4 rounded-full bg-cyan-500/10 text-cyan-400 mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <Mail size={32} />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  Email
                </h3>
                <a 
                  href={`mailto:${siteContent.company.email}`}
                  className="text-base text-gray-400 hover:text-neon-blue transition-colors"
                >
                  {siteContent.company.email}
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="glass-card p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 group">
                <div className="inline-flex p-4 rounded-full bg-cyan-500/10 text-cyan-400 mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <Phone size={32} />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  Phone
                </h3>
                <a 
                  href={`tel:${siteContent.company.phone}`}
                  className="text-base text-gray-400 hover:text-neon-blue transition-colors"
                >
                  {siteContent.company.phone}
                </a>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={300}>
            <div className="mt-16 text-center">
              <p className="text-gray-400 mb-8">
                Ready to secure your critical infrastructure? Reach out to us today.
              </p>
              <a
                href={`mailto:${siteContent.company.email}`}
                className="inline-flex items-center justify-center px-8 py-4 bg-neon-blue text-cyber-black font-bold rounded-lg hover:bg-cyan-400 transition-all hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:scale-105"
              >
                Send us an Email
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};
