"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide the loader after 2.2 seconds (gives a good sense of load without being annoying)
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-custom"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center">
            {/* Coffee Cup Animation */}
            <div className="relative w-28 h-28 flex items-end justify-center mb-6">
              {/* Steam waves */}
              <div className="absolute top-2 flex space-x-2.5">
                <motion.div
                  className="w-1.5 h-6 bg-primary rounded-full"
                  animate={{ y: [0, -18, 0], opacity: [0, 0.8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.1, ease: "easeInOut" }}
                />
                <motion.div
                  className="w-1.5 h-8 bg-accent rounded-full"
                  animate={{ y: [0, -22, 0], opacity: [0, 0.8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.4, ease: "easeInOut" }}
                />
                <motion.div
                  className="w-1.5 h-6 bg-primary rounded-full"
                  animate={{ y: [0, -18, 0], opacity: [0, 0.8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.7, ease: "easeInOut" }}
                />
              </div>

              {/* Cup Body Container */}
              <div className="relative">
                {/* Cup Body */}
                <div className="w-20 h-16 bg-dark border-4 border-dark rounded-b-3xl relative overflow-hidden">
                  {/* Coffee Liquid Filling */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 bg-primary"
                    initial={{ height: "0%" }}
                    animate={{ height: "75%" }}
                    transition={{ duration: 1.6, ease: "easeInOut" }}
                  />
                  
                  {/* Cream Froth Top */}
                  <motion.div
                    className="absolute bottom-[70%] left-0 right-0 h-2 bg-secondary"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  />
                </div>

                {/* Cup Handle */}
                <div className="w-6 h-10 border-4 border-dark border-l-0 rounded-r-full absolute -right-5 bottom-4" />
              </div>
            </div>

            {/* Title & Slogan */}
            <motion.h2
              className="text-2xl font-bold tracking-widest text-dark uppercase font-heading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Cafe Brewtopia
            </motion.h2>

            <motion.div
              className="h-[2px] w-12 bg-accent my-3"
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            />

            <motion.p
              className="text-xs text-dark/60 font-medium tracking-wide font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              Where Great Coffee Meets Great Conversations
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
