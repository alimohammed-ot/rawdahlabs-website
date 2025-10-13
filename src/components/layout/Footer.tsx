import { Link } from "react-router-dom";
import { Linkedin, Twitter } from "lucide-react";
import { colors, fontSize } from "../../styles/design-tokens";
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
    <footer
      className="py-16"
      style={{ backgroundColor: colors.primary.navyBlue }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-1">
            <h3
              className="font-bold mb-4"
              style={{
                fontSize: fontSize.xl,
                color: colors.neutral.white,
              }}
            >
              {siteContent.company.name}
            </h3>
            <p
              className="mb-4"
              style={{
                fontSize: fontSize.sm,
                color: colors.neutral.lightGray,
              }}
            >
              {siteContent.company.description}
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4
                className="font-semibold mb-4"
                style={{
                  fontSize: fontSize.base,
                  color: colors.neutral.white,
                }}
              >
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="hover:opacity-80 transition-opacity"
                      style={{
                        fontSize: fontSize.sm,
                        color: colors.neutral.lightGray,
                      }}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-8 border-t flex flex-col md:flex-row justify-between items-center"
          style={{ borderColor: `${colors.neutral.white}20` }}
        >
          <div className="mb-4 md:mb-0">
            <p
              style={{
                fontSize: fontSize.sm,
                color: colors.neutral.lightGray,
              }}
            >
              {siteContent.company.location}
            </p>
            <p
              className="mt-2"
              style={{
                fontSize: fontSize.sm,
                color: colors.neutral.lightGray,
              }}
            >
              © {new Date().getFullYear()} {siteContent.company.name}. All
              rights reserved.
            </p>
          </div>

          <div className="flex space-x-4">
            <a
              href="#"
              className="hover:opacity-80 transition-opacity"
              style={{ color: colors.neutral.white }}
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#"
              className="hover:opacity-80 transition-opacity"
              style={{ color: colors.neutral.white }}
              aria-label="Twitter"
            >
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
