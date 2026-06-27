"use client";

import { Coffee, Instagram, Facebook, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(href.replace("#", ""));
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-dark text-secondary pt-16 pb-8 border-t border-dark/20 relative overflow-hidden">
      {/* Absolute Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Brand & Slogan */}
        <div className="space-y-4">
          <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex items-center space-x-2">
            <Coffee className="w-8 h-8 text-primary" />
            <span className="font-heading text-2xl font-bold text-white tracking-wide">
              Brewtopia
            </span>
          </a>
          <p className="text-sm text-secondary/70 font-body leading-relaxed">
            Where great coffee meets great conversations. Satara's premium destination for handcrafted brews, delicious food, and unforgettable memories.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-4 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary/80 hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary/80 hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/919763672293"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary/80 hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-white font-heading text-lg font-semibold tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {[
              { name: "Home", href: "#home" },
              { name: "About Us", href: "#about" },
              { name: "Our Menu", href: "#menu" },
              { name: "Gallery", href: "#gallery" },
              { name: "Special Events", href: "#events" },
              { name: "Reviews", href: "#reviews" },
              { name: "Contact Us", href: "#contact" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm text-secondary/70 hover:text-primary transition-colors duration-200 font-body"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="space-y-4">
          <h4 className="text-white font-heading text-lg font-semibold tracking-wider">
            Opening Hours
          </h4>
          <ul className="space-y-3 text-sm text-secondary/70 font-body">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Monday - Friday</span>
              <span className="text-white font-medium">10:00 AM - 10:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Saturday</span>
              <span className="text-white font-medium">10:00 AM - 11:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Sunday</span>
              <span className="text-white font-medium">10:00 AM - 11:00 PM</span>
            </li>
            <li>
              <span className="text-xs text-primary font-medium block mt-1">
                * Note: Last kitchen order at 9:30 PM
              </span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h4 className="text-white font-heading text-lg font-semibold tracking-wider">
            Newsletter
          </h4>
          <p className="text-sm text-secondary/70 font-body leading-relaxed">
            Subscribe to our newsletter for exclusive offers, recipe releases, and event announcements.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col space-y-2.5">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-secondary placeholder-secondary/40 text-sm outline-none focus:border-primary/50 transition-colors font-body pr-10"
              />
              <button
                type="submit"
                className="absolute right-3 top-3.5 text-secondary/60 hover:text-primary transition-colors"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <span className="text-xs text-primary font-medium font-body animate-fade-in">
                Successfully subscribed! Check your inbox.
              </span>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-secondary/50 font-body space-y-4 md:space-y-0">
        <p>© 2026 Cafe Brewtopia. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
