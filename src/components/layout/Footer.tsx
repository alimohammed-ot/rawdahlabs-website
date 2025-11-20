import { Link } from "react-router-dom";
import { Linkedin, Twitter, Mail, MapPin } from "lucide-react";
import { siteContent } from "../../content/site-content";

const footerSections = [
  {
    title: "Platform",
    links: [
      { name: "Overview", path: "/platform" },
      { name: "Capabilities", path: "/platform#capabilities" },
      { name: "Threat Intelligence", path: "/platform#intelligence" },
    ],
  },
  {
    title: "Industries",
    links: [
      { name: "Oil & Gas", path: "/industries#oil-gas" },
      { name: "Electric Utilities", path: "/industries#electric" },
      { name: "Water Systems", path: "/industries#water" },
      { name: "Manufacturing", path: "/industries#manufacturing" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", path: "/about" },
      { name: "Contact", path: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-cyber-black border-t border-white/5">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              {siteContent.company.name}
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {siteContent.company.description}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin size={16} className="text-cyan-400" />
                {siteContent.company.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail size={16} className="text-cyan-400" />
                {siteContent.company.email}
              </div>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-base font-semibold text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-neon-blue transition-colors inline-flex items-center group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">
                        {link.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {siteContent.company.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/5 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/30 flex items-center justify-center text-gray-400 hover:text-neon-blue transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/5 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/30 flex items-center justify-center text-gray-400 hover:text-neon-blue transition-all"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
