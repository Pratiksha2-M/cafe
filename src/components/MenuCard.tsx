"use client";

import { motion } from "framer-motion";
import { Star, MessageSquare } from "lucide-react";
import { MenuItem } from "@/data/menu";

interface MenuCardProps {
  item: MenuItem;
  onViewDetails: (item: MenuItem) => void;
}

export default function MenuCard({ item, onViewDetails }: MenuCardProps) {
  const { name, description, price, category, image, isVeg, isPopular, rating } = item;

  // Format WhatsApp Link
  const encodedMsg = encodeURIComponent(
    `Hi, I would like to order ${name} (₹${price}) from Cafe Brewtopia.`
  );
  const whatsappUrl = `https://wa.me/919763672293?text=${encodedMsg}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="glassmorphism rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col h-full border border-secondary/50 group"
    >
      {/* Food Image Container */}
      <div className="relative overflow-hidden h-52 w-full bg-secondary/30">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none">
          {/* Category Badge */}
          <span className="bg-dark/85 backdrop-blur-sm text-secondary text-xs px-2.5 py-1 rounded-full font-medium tracking-wide">
            {category.replace(/[^\w\s\u00C0-\u017F]|_/g, "").trim()}
          </span>

          {/* Popularity Badge */}
          {isPopular && (
            <span className="bg-gold text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md flex items-center space-x-0.5 uppercase tracking-wider animate-pulse">
              <span>★</span>
              <span>Popular</span>
            </span>
          )}
        </div>

        {/* Veg Badge Overlay (Bottom Left) */}
        {isVeg && (
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm p-1 rounded border border-green-500 shadow-sm flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-green-600 rounded-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
            </div>
          </div>
        )}

        {/* Rating Overlay (Bottom Right) */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm flex items-center space-x-1">
          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
          <span className="text-xs font-semibold text-dark">{rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-heading text-lg font-bold text-dark mb-1 group-hover:text-accent transition-colors duration-200">
          {name}
        </h3>
        
        <p className="text-xs text-dark/75 font-body flex-grow line-clamp-2 mb-4 leading-relaxed">
          {description}
        </p>

        {/* Price & Buttons */}
        <div className="mt-auto">
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-sm font-semibold text-dark/60 font-body">Price</span>
            <span className="text-xl font-bold text-dark font-body">₹{price}</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* View Details */}
            <button
              onClick={() => onViewDetails(item)}
              className="py-2.5 px-3 rounded-xl border border-dark/20 text-dark hover:bg-secondary text-xs font-semibold transition-colors duration-200 font-body text-center"
            >
              View Details
            </button>

            {/* Order on WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-dark text-white hover:bg-accent text-xs font-semibold transition-colors duration-200 font-body flex items-center justify-center space-x-1.5 shadow hover:shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>Order Now</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
