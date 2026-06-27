"use client";

import { useEffect, useState } from "react";
import { ArrowUp, CalendarDays } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToReservation = () => {
    const reservationSection = document.getElementById("reservation");
    if (reservationSection) {
      window.scrollTo({
        top: reservationSection.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const openWhatsApp = () => {
    const msg = encodeURIComponent("Hi Cafe Brewtopia, I'd like to ask about menu items or table availability!");
    window.open(`https://wa.me/919763672293?text=${msg}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 items-end">
      {/* Scroll to Top */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-white text-dark shadow-xl hover:bg-secondary hover:shadow-2xl flex items-center justify-center border border-secondary transition-all transform hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-dark" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Reserve Table shortcut */}
      <motion.button
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.95 }}
        onClick={scrollToReservation}
        className="w-12 h-12 rounded-full bg-dark text-white shadow-xl hover:bg-accent flex items-center justify-center transition-all"
        aria-label="Book a table"
      >
        <CalendarDays className="w-5 h-5 text-white" />
      </motion.button>

      {/* WhatsApp chat */}
      <motion.button
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.95 }}
        onClick={openWhatsApp}
        className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20ba5a] flex items-center justify-center transition-all"
        aria-label="Chat on WhatsApp"
      >
        {/* WhatsApp Icon */}
        <svg
          className="w-6 h-6 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.114-2.905-6.99C16.257 1.875 13.79 1.846 11.15 1.845c-5.438 0-9.863 4.417-9.867 9.864-.001 1.73.457 3.418 1.323 4.906L1.572 22.23l5.075-1.332zM18.15 14.385c-.33-.165-1.951-.963-2.251-1.072-.3-.109-.518-.164-.736.164-.218.328-.84.84-.1.028 1.036-.218.327-.503.22-.821.11-.3-.164-1.31-.537-2.243-.88-.934-.336-.934-.736-.33-.736-.183 0-.33-.04-.518-.109s-.736-.33-.963-.736c-.227-.406-.024-.627.177-.827.18-.18.4-.464.6-.696.2-.232.267-.39.4-.652.133-.262.067-.492-.033-.696-.1-.203-.736-1.776-1.008-2.433-.267-.64-.537-.55-.736-.56-.19-.01-.409-.012-.627-.012-.218 0-.573.082-.873.41-.3.327-1.145 1.12-1.145 2.73s1.173 3.167 1.336 3.385c.164.218 2.308 3.525 5.59 4.945.78.337 1.39.54 1.86.69.784.249 1.498.214 2.061.129.627-.094 1.951-.797 2.223-1.57.273-.77.273-1.43.19-1.566-.083-.136-.303-.218-.633-.383z" />
        </svg>
      </motion.button>
    </div>
  );
}
