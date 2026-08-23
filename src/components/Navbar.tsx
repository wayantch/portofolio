import React, { useState, useEffect } from "react";
import { NAV_LINKS } from "../constants/portfolioData";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Track if scrolled past the initial top threshold
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide or show navbar based on scroll direction
      if (currentScrollY <= 50) {
        // Keep navbar visible at the top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling DOWN -> hide navbar
        setIsVisible(false);
        setIsOpen(false); // Close mobile menu drawer on scroll hide
      } else {
        // Scrolling UP -> show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-4 left-0 right-0 z-50 w-full px-margin-mobile md:px-margin-desktop transition-all duration-300 transform ${
        isVisible ? "translate-y-0" : "-translate-y-[180%]"
      }`}
    >
      {/* Floating Rounded Glass Container */}
      <div
        className={`mx-auto max-w-7xl w-full flex justify-between items-center py-4 px-6 md:px-10 rounded-full transition-all duration-300 relative ${
          isScrolled
            ? "glass shadow-md matcha-glow border border-primary/20"
            : "glass shadow-sm border border-primary/10"
        }`}
      >
        {/* Decorative background wave pattern, same style as the Hero section waves */}
        {/* <div className="absolute inset-0 rounded-full overflow-hidden -z-10 pointer-events-none select-none">
          <svg
            className="absolute bottom-0 left-0 w-full h-full"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,90.13,26.11,146,39.3,203.48,51.21,261.1,55.19A343.32,343.32,0,0,0,321.39,56.44Z"
              className="fill-gray-100 dark:fill-gray-800/10"
            />
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A342.2,342.2,0,0,1,0,37.38V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              className="fill-gray-200/40 dark:fill-gray-700/6"
            />
          </svg>
        </div> */}

        <div className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed-dim">
          Wynnsea
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              className="font-body-md text-body-md text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors relative nav-link-hover"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/cv_wayan.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary px-4 py-2.5 rounded-full font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all inline-block text-center"
          >
            Lihat Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-primary focus:outline-none flex items-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="material-symbols-outlined">
            {isOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Mobile Drawer (Nested to stay rounded and aligned inside the floating box) */}
        {isOpen && (
          <div className="md:hidden absolute top-[calc(100%+12px)] left-0 w-full p-6 glass rounded-3xl border border-primary/10 shadow-lg flex flex-col items-center gap-4 animate-fade-in">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                className="font-body-md text-body-md text-secondary hover:text-primary transition-colors w-full text-center py-2"
                href={link.href}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/cv_wayan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary w-full max-w-[200px] py-2 rounded-full font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all text-center inline-block mt-2"
            >
              Lihat Resume
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
