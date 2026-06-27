"use client";

import { useState, useEffect } from "react";
import { Menu, X, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Special Events", href: "#events" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 100;
      const sections = ["home", "about", "menu", "gallery", "events", "reviews", "contact"];
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-md py-4 border-b border-secondary"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex items-center space-x-2 group">
          <Coffee className={`w-8 h-8 transition-colors duration-300 ${isScrolled ? "text-accent" : "text-white"}`} />
          <span
            className={`font-heading text-xl md:text-2xl font-bold tracking-wide transition-colors duration-300 ${
              isScrolled ? "text-dark" : "text-white"
            }`}
          >
            Cafe Brewtopia
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium transition-all duration-300 relative py-1 hover:text-accent font-body ${
                  isActive
                    ? "text-accent font-semibold"
                    : isScrolled
                    ? "text-dark/80"
                    : "text-white/90"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action Button (Desktop) */}
        <div className="hidden lg:block">
          <a
            href="#reservation"
            onClick={(e) => handleLinkClick(e, "#reservation")}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 shadow hover:shadow-lg transform hover:-translate-y-0.5 font-body ${
              isScrolled
                ? "bg-dark text-white hover:bg-accent"
                : "bg-white text-dark hover:bg-primary hover:text-white"
            }`}
          >
            Reserve Table
          </a>
        </div>

        {/* Mobile Hamburger Menu Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={`w-7 h-7 ${isScrolled ? "text-dark" : "text-white"}`} />
          ) : (
            <Menu className={`w-7 h-7 ${isScrolled ? "text-dark" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-b border-secondary overflow-hidden shadow-lg absolute top-full left-0 right-0"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-base font-medium py-2 px-3 rounded-lg transition-colors font-body ${
                      isActive
                        ? "bg-secondary text-accent font-semibold"
                        : "text-dark/80 hover:bg-bg-custom hover:text-accent"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href="#reservation"
                onClick={(e) => handleLinkClick(e, "#reservation")}
                className="w-full text-center py-3 bg-dark text-white rounded-xl font-semibold text-base transition-colors hover:bg-accent font-body mt-2 block"
              >
                Reserve Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
