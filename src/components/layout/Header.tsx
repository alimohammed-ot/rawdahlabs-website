import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { siteContent } from "../../content/site-content";

const navItems = [
  { name: "Platform", path: "/platform" },
  { name: "Industries", path: "/industries" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      style={{
        background: "linear-gradient(135deg, #0A1828 0%, #06111D 100%)",
      }}
      className="fixed w-full top-0 z-50 backdrop-blur-md bg-primary-navy/95 border-b border-primary-navy/25"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="font-bold tracking-tight text-xl sm:text-2xl text-white">
              {siteContent.company.name}
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-white hover:opacity-80 transition-opacity"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <>
          {/* Backdrop overlay */}
          <div
            className="md:hidden fixed inset-0 top-16 sm:top-20 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Mobile menu */}
          <div
            className="md:hidden fixed inset-x-0 top-16 sm:top-20 z-40 overflow-y-auto"
            style={{
              background: "linear-gradient(135deg, #0A1828 0%, #051018 100%)",
              maxHeight: "calc(100vh - 4rem)",
            }}
          >
            <div className="flex flex-col items-stretch py-6 px-4 space-y-2 safe-area-inset">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white text-lg sm:text-xl font-semibold hover:text-cyber-teal hover:bg-white/5 transition-colors px-6 py-4 rounded-lg text-center min-h-[48px] flex items-center justify-center"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </header>
  );
};
