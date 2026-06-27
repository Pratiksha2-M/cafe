"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coffee,
  Wifi,
  Cake,
  Gamepad2,
  Tv,
  Heart,
  Search,
  Star,
  MessageSquare,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  X,
  ShieldCheck,
  Utensils,
  Award,
  Users
} from "lucide-react";

// Components
import Navbar from "@/components/Navbar";
import MenuCard from "@/components/MenuCard";
import ReviewCard from "@/components/ReviewCard";
import ReservationForm from "@/components/ReservationForm";
import AnimatedCounter from "@/components/AnimatedCounter";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

// Data
import { MENU_ITEMS, MenuItem } from "@/data/menu";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { REVIEWS } from "@/data/reviews";
import { SPECIAL_EVENTS } from "@/data/events";

// Menu Categories List
const MENU_CATEGORIES = [
  "All",
  "☕ Hot Coffee",
  "🧊 Cold Coffee",
  "🥛 Latte",
  "🍋 Ice Tea",
  "🍦 Dalgona Creamy",
  "🥤 Shakes",
  "🍕 Pizza",
  "🍝 Pasta",
  "🥪 Sandwiches",
  "🍔 Burgers",
  "🍟 Snacks",
  "🍰 Desserts",
];

// Gallery Categories List
const GALLERY_CATEGORIES = [
  "All",
  "Cafe Interior",
  "Coffee",
  "Pizza",
  "Pasta",
  "Sandwiches",
  "Birthday Decorations",
  "Friends",
  "Ambience",
];

export default function Home() {
  // Menu State
  const [selectedMenuCategory, setSelectedMenuCategory] = useState("All");
  const [menuSearchQuery, setMenuSearchQuery] = useState("");
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  // Gallery State
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Review Carousel State
  const [reviewIndex, setReviewIndex] = useState(0);

  // Reservation Form Autofill message
  const [reservationMessage, setReservationMessage] = useState("");
  const reservationSectionRef = useRef<HTMLDivElement | null>(null);

  // Autofill Reservation message & scroll down
  const handleBookEvent = (eventName: string) => {
    setReservationMessage(`Hi, I would like to book Cafe Brewtopia for a "${eventName}". Please contact me to discuss arrangements.`);
    if (reservationSectionRef.current) {
      window.scrollTo({
        top: reservationSectionRef.current.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  // Filter Menu Items
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedMenuCategory === "All" || item.category === selectedMenuCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(menuSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter Gallery Items
  const filteredGalleryItems = GALLERY_ITEMS.filter((item) => {
    return (
      selectedGalleryCategory === "All" || item.category === selectedGalleryCategory
    );
  });

  // Chef's Specials (Filter manually or display specified ones)
  const chefsSpecials = MENU_ITEMS.filter((item) =>
    [
      "Chocolate Nutella Shake",
      "Brownie Cold Coffee",
      "Caramel Coffee",
      "Oreo Shake",
    ].includes(item.name)
  );

  // Review sliding helper
  const nextReview = () => {
    setReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };
  const prevReview = () => {
    setReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  // Auto rotate reviews
  useEffect(() => {
    const interval = setInterval(nextReview, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Premium Coffee Cup Filling Loader */}
      <LoadingScreen />

      <Navbar />

      <main className="overflow-x-hidden min-h-screen">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&auto=format&fit=crop&q=80')`,
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/75 to-dark/95 z-0" />

          {/* Floating coffee beans background animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-primary/20 text-4xl"
                style={{
                  top: `${Math.random() * 80}%`,
                  left: `${Math.random() * 90}%`,
                }}
                animate={{
                  y: [0, -40, 0],
                  x: [0, Math.random() * 20 - 10, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 8 + Math.random() * 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ☕
              </motion.div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto px-6 text-center relative z-20 pt-20">
            {/* Soft decorative tag */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-xs font-semibold tracking-widest text-primary uppercase font-body">
                Satara's Premium Hangout Spot
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-wide leading-tight mb-6"
            >
              Where Great Coffee Meets <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Great Conversations
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base sm:text-lg md:text-xl text-secondary/80 max-w-2xl mx-auto font-body font-light leading-relaxed mb-10"
            >
              Experience handcrafted coffee, delicious pizzas, creamy pasta, refreshing beverages, and unforgettable moments in the heart of Satara.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#menu"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-dark text-white font-semibold hover:bg-gradient-to-r hover:from-primary hover:to-accent transition-all duration-300 font-body shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-dark/20 text-center"
              >
                Explore Menu
              </a>
              <a
                href="#reservation"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-dark font-semibold hover:bg-secondary transition-all duration-300 font-body shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-center"
              >
                Reserve Table
              </a>
            </motion.div>
          </div>

          {/* Bottom Fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg-custom to-transparent z-10" />
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 bg-bg-custom relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Side: Premium Image Layout */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] md:aspect-[1.4] z-10">
                  <img
                    src="https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&auto=format&fit=crop&q=80"
                    alt="Brewtopia Cafe Interior"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
                </div>
                
                {/* Floating graphic overlay card */}
                <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl z-20 border border-secondary max-w-[200px] hidden sm:block">
                  <div className="flex items-center space-x-1 mb-2 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <h4 className="text-sm font-bold text-dark font-heading mb-1">Satara's No. 1 Cafe</h4>
                  <p className="text-[10px] text-dark/60 font-body">As rated by over 5000+ local coffee lovers</p>
                </div>
              </motion.div>

              {/* Right Side: Copy & Feature Cards */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-3">
                  <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                    Our Story
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark leading-tight">
                    About Brewtopia
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-dark/75 font-body leading-relaxed font-light">
                  <p>
                    Welcome to <strong>Cafe Brewtopia</strong>, Satara's favorite destination for handcrafted coffee, delicious food, and memorable experiences.
                  </p>
                  <p>
                    Whether you're meeting friends, celebrating birthdays, working remotely, or spending quality time with family, Brewtopia offers the perfect ambiance with comfortable seating, rich aromas, and a warm, inviting setting.
                  </p>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6">
                  {[
                    { icon: Coffee, label: "Premium Coffee" },
                    { icon: Utensils, label: "Fresh Food" },
                    { icon: Cake, label: "Birthday Celebrations" },
                    { icon: Gamepad2, label: "Snooker Area" },
                    { icon: Wifi, label: "Free Wi-Fi" },
                    { icon: Tv, label: "Comfortable Seating" },
                  ].map((feat, idx) => (
                    <motion.div
                      key={feat.label}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="p-4 bg-white rounded-2xl shadow-sm border border-secondary flex flex-col items-center text-center space-y-2"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                        <feat.icon className="w-5 h-5 text-accent" />
                      </div>
                      <span className="text-xs font-semibold text-dark font-body">{feat.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CHEF'S SPECIAL SECTION */}
        <section className="py-24 bg-secondary/35 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Signature Treats
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark leading-tight">
                Chef's Specials
              </h2>
              <div className="h-[2px] w-16 bg-accent mx-auto" />
            </div>

            {/* Chef's Special cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {chefsSpecials.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-3xl p-5 shadow-lg border border-secondary flex flex-col h-full relative group transform transition-transform hover:-translate-y-2"
                >
                  {/* Golden Best Seller badge */}
                  <div className="absolute top-4 left-4 z-10 bg-gold text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md flex items-center space-x-1 uppercase tracking-widest">
                    <Award className="w-3.5 h-3.5 fill-current" />
                    <span>Golden Best Seller</span>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl h-48 mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-dark mb-1">
                    {item.name}
                  </h3>
                  
                  <p className="text-xs text-dark/65 font-body flex-grow line-clamp-2 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-extrabold text-dark font-body">₹{item.price}</span>
                    <button
                      onClick={() => setSelectedMenuItem(item)}
                      className="py-2 px-4 rounded-xl bg-dark text-white hover:bg-accent text-xs font-semibold transition-all font-body"
                    >
                      Quick Order
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SPECIAL OFFERS BANNER */}
        <section className="py-12 bg-bg-custom">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-primary/95 to-accent/95 rounded-3xl p-8 md:p-12 shadow-xl text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-white/20"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full filter blur-2xl pointer-events-none" />

              <div className="space-y-3 text-center md:text-left relative z-10">
                <span className="bg-white/20 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-widest font-body">
                  Weekend Special Offer
                </span>
                <h3 className="font-heading text-3xl md:text-4xl font-extrabold tracking-wide">
                  Buy 2 Coffees & Get 10% OFF!
                </h3>
                <p className="text-sm text-white/80 font-body font-light max-w-md">
                  Make your weekends extra special. Grab your favorites and enjoy high quality handcrafted coffee with a delicious discount.
                </p>
              </div>

              <div className="relative z-10 flex-shrink-0">
                <a
                  href="#menu"
                  className="px-8 py-4 bg-white text-accent hover:bg-secondary font-bold rounded-full transition-all duration-300 font-body shadow-lg hover:shadow-xl block text-center"
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MENU SECTION */}
        <section id="menu" className="py-24 bg-bg-custom relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Taste the Goodness
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Our Menu
              </h2>
              <p className="text-sm text-dark/65 font-body max-w-md mx-auto leading-relaxed">
                Freshly brewed coffee, handcrafted beverages, and delicious treats made with love.
              </p>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            {/* Search Bar & Filters Controls */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12">
              {/* Category Slider */}
              <div className="w-full lg:w-3/4 overflow-x-auto no-scrollbar flex items-center space-x-2.5 pb-2">
                {MENU_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedMenuCategory(category)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 font-body ${
                      selectedMenuCategory === category
                        ? "bg-dark text-white shadow-md"
                        : "bg-white text-dark/75 hover:bg-secondary border border-secondary/80"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="w-full lg:w-1/4 relative">
                <Search className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
                <input
                  type="text"
                  placeholder="Search our menu..."
                  value={menuSearchQuery}
                  onChange={(e) => setMenuSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-dark/10 bg-white focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-xs font-body text-dark shadow-sm"
                />
              </div>
            </div>

            {/* Menu Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredMenuItems.map((item) => (
                  <motion.div key={item.id} layout>
                    <MenuCard item={item} onViewDetails={setSelectedMenuItem} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredMenuItems.length === 0 && (
              <div className="text-center py-16">
                <p className="text-dark/60 text-sm font-body">No items found matching your filter or query.</p>
              </div>
            )}
          </div>
        </section>

        {/* DETAILS LIGHTBOX MODAL */}
        <AnimatePresence>
          {selectedMenuItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMenuItem(null)}
                className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
              />

              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full relative z-10 shadow-2xl border border-secondary flex flex-col md:flex-row"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedMenuItem(null)}
                  className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm text-dark flex items-center justify-center hover:bg-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left side: Image */}
                <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-secondary/30">
                  <img
                    src={selectedMenuItem.image}
                    alt={selectedMenuItem.name}
                    className="w-full h-full object-cover"
                  />
                  {selectedMenuItem.isVeg && (
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-1 rounded border border-green-500 shadow-sm flex items-center justify-center">
                      <div className="w-3.5 h-3.5 border-2 border-green-600 rounded-sm flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Right side: Details */}
                <div className="p-6 md:p-8 w-full md:w-1/2 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] bg-dark text-secondary px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider mb-3.5 inline-block">
                      {selectedMenuItem.category.replace(/[^\w\s\u00C0-\u017F]|_/g, "").trim()}
                    </span>

                    <h3 className="font-heading text-2xl font-bold text-dark mb-2">
                      {selectedMenuItem.name}
                    </h3>

                    <div className="flex items-center space-x-1.5 mb-4">
                      <div className="flex space-x-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.round(selectedMenuItem.rating)
                                ? "text-gold fill-gold"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-dark/70 font-body">
                        {selectedMenuItem.rating.toFixed(1)} / 5.0
                      </span>
                    </div>

                    <p className="text-xs md:text-sm text-dark/75 font-body leading-relaxed mb-6">
                      {selectedMenuItem.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between border-t border-secondary/80 pt-4 mb-5">
                      <span className="text-xs font-semibold text-dark/50 uppercase font-body">Total Price</span>
                      <span className="text-2xl font-extrabold text-dark font-body">₹{selectedMenuItem.price}</span>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      <a
                        href={`https://wa.me/919763672293?text=${encodeURIComponent(
                          `Hi Cafe Brewtopia, I would like to order "${selectedMenuItem.name}" (₹${selectedMenuItem.price}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3 px-4 rounded-xl bg-dark hover:bg-accent text-white font-semibold text-xs tracking-wider transition-colors font-body text-center flex items-center justify-center space-x-2"
                      >
                        <MessageSquare className="w-4 h-4 fill-current" />
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* WHY CHOOSE US SECTION */}
        <section className="py-24 bg-secondary/35 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Why Brewtopia?
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Why Choose Us
              </h2>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            {/* Why choose us cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Premium Coffee",
                  description: "Expertly selected coffee beans roasted to perfection, giving you a rich and unforgettable flavor in every single sip.",
                  icon: Coffee,
                },
                {
                  title: "Fresh Ingredients",
                  description: "Every pizza, pasta, and sandwich is made fresh upon order using premium organic locally sourced ingredients.",
                  icon: Utensils,
                },
                {
                  title: "Friendly Staff",
                  description: "Our baristas and service staff are dedicated to delivering a cozy, welcoming, and premium experience for everyone.",
                  icon: Heart,
                },
                {
                  title: "Instagram Worthy Ambience",
                  description: "Designed with elegant lights, modern decor, and comfortable seating—perfect for your next viral post.",
                  icon: Sparkles,
                },
                {
                  title: "Affordable Prices",
                  description: "Enjoy premium café quality food and handcrafted drinks at highly affordable and friendly pricing.",
                  icon: Award,
                },
                {
                  title: "Perfect Hangout Spot",
                  description: "Equipped with high-speed Wi-Fi, snooker lounge, board games, and custom layouts for friends and families.",
                  icon: Gamepad2,
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-3xl border border-secondary shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-dark/70 font-body leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* STATISTICS SECTION */}
        <section className="py-20 bg-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&auto=format&fit=crop&q=80')` }} />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
              {/* Happy Customers */}
              <div className="space-y-2">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary font-body">
                  <AnimatedCounter value={5000} suffix="+" />
                </h3>
                <p className="text-xs md:text-sm text-secondary/70 uppercase tracking-widest font-body font-semibold">
                  Happy Customers
                </p>
              </div>

              {/* Google Reviews */}
              <div className="space-y-2">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary font-body">
                  <AnimatedCounter value={66} suffix="+" />
                </h3>
                <p className="text-xs md:text-sm text-secondary/70 uppercase tracking-widest font-body font-semibold">
                  Google Reviews
                </p>
              </div>

              {/* Google Rating */}
              <div className="space-y-2">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary font-body">
                  <AnimatedCounter value={4.8} decimals={1} suffix="★" />
                </h3>
                <p className="text-xs md:text-sm text-secondary/70 uppercase tracking-widest font-body font-semibold">
                  Google Rating
                </p>
              </div>

              {/* Birthday Celebrations */}
              <div className="space-y-2">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary font-body">
                  <AnimatedCounter value={100} suffix="+" />
                </h3>
                <p className="text-xs md:text-sm text-secondary/70 uppercase tracking-widest font-body font-semibold">
                  Birthdays Celebrated
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="py-24 bg-bg-custom relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Visual Delights
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Our Gallery
              </h2>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            {/* Gallery filter category tabs */}
            <div className="flex items-center justify-center overflow-x-auto no-scrollbar space-x-2 mb-12 pb-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedGalleryCategory(cat)}
                  className={`flex-shrink-0 px-4.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 font-body ${
                    selectedGalleryCategory === cat
                      ? "bg-dark text-white"
                      : "bg-white text-dark/85 hover:bg-secondary border border-secondary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Pinterest Masonry Grid */}
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {filteredGalleryItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  onClick={() => {
                    // Find actual index in GALLERY_ITEMS for lightbox navigation
                    const actualIdx = GALLERY_ITEMS.findIndex((gi) => gi.id === item.id);
                    setLightboxIndex(actualIdx);
                  }}
                  className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm border border-secondary/50 group cursor-pointer relative"
                  whileHover={{ y: -4 }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
                    <span className="text-white text-sm font-body font-semibold tracking-wider text-center px-4">
                      {item.title}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY LIGHTBOX */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="absolute inset-0 bg-dark/95 backdrop-blur-sm"
              />

              <div className="relative max-w-4xl w-full z-10 flex flex-col items-center">
                {/* Close Lightbox */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute -top-12 right-2 text-white hover:text-primary transition-colors z-20"
                >
                  <X className="w-8 h-8" />
                </button>

                {/* Left/Right buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-20"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev! + 1) % GALLERY_ITEMS.length);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-20"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Lightbox Image */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-dark/40 max-h-[75vh] rounded-2xl overflow-hidden flex items-center justify-center border border-white/10"
                >
                  <img
                    src={GALLERY_ITEMS[lightboxIndex].image}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="max-w-full max-h-[75vh] object-contain rounded-2xl"
                  />
                </motion.div>

                {/* Title */}
                <p className="text-white text-center mt-4 font-body text-base tracking-wide">
                  {GALLERY_ITEMS[lightboxIndex].title} (
                  <span className="text-primary font-semibold">
                    {GALLERY_ITEMS[lightboxIndex].category}
                  </span>
                  )
                </p>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* SPECIAL EVENTS SECTION */}
        <section id="events" className="py-24 bg-secondary/35 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Celebrate with Us
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Special Events
              </h2>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SPECIAL_EVENTS.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-secondary flex flex-col h-full group"
                >
                  {/* Event Image */}
                  <div className="h-60 overflow-hidden relative">
                    <img
                      src={event.image}
                      alt={event.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-dark mb-2.5">
                        {event.name}
                      </h3>
                      <p className="text-xs md:text-sm text-dark/70 font-body leading-relaxed mb-6 font-light">
                        {event.description}
                      </p>
                    </div>

                    <button
                      onClick={() => handleBookEvent(event.name)}
                      className="w-full py-3 bg-dark hover:bg-accent text-white font-semibold text-sm rounded-xl transition-all duration-300 font-body text-center shadow"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOMER REVIEWS SECTION */}
        <section id="reviews" className="py-24 bg-bg-custom relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Words of Appreciation
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Customer Reviews
              </h2>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            {/* Google Reviews Carousel Layout */}
            <div className="relative max-w-2xl mx-auto">
              <div className="overflow-hidden py-4">
                <motion.div
                  key={reviewIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="px-2"
                >
                  <ReviewCard review={REVIEWS[reviewIndex]} />
                </motion.div>
              </div>

              {/* Slider Dots indicators */}
              <div className="flex justify-center space-x-2 mt-6">
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setReviewIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      reviewIndex === idx ? "bg-accent w-6" : "bg-dark/15"
                    }`}
                    aria-label={`Go to review ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Left/Right click handlers */}
              <div className="absolute top-1/2 -translate-y-1/2 -left-16 hidden md:block">
                <button
                  onClick={prevReview}
                  className="w-10 h-10 rounded-full border border-dark/10 bg-white hover:bg-secondary flex items-center justify-center shadow-sm text-dark transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 -right-16 hidden md:block">
                <button
                  onClick={nextReview}
                  className="w-10 h-10 rounded-full border border-dark/10 bg-white hover:bg-secondary flex items-center justify-center shadow-sm text-dark transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* RESERVATION SECTION */}
        <section
          id="reservation"
          ref={reservationSectionRef}
          className="py-24 bg-secondary/35 relative"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Book a Spot
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Reserve Table
              </h2>
              <p className="text-sm text-dark/70 font-body max-w-sm mx-auto leading-relaxed">
                Save your table ahead of time for celebrations, cozy gatherings, or study sessions.
              </p>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-xl border border-secondary">
              {/* Inject custom prop for message autofill */}
              <div className="mb-4 text-xs font-semibold text-primary block">
                {reservationMessage && (
                  <div className="flex items-center justify-between bg-primary/10 border border-primary/20 px-4 py-2.5 rounded-xl text-primary font-body">
                    <span>Active booking preset: Event details set!</span>
                    <button
                      onClick={() => setReservationMessage("")}
                      className="text-primary hover:text-accent font-bold"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
              
              {/* Form Component */}
              <ReservationForm />
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 bg-bg-custom relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center space-y-3 mb-16">
              <span className="text-sm font-bold text-accent tracking-widest uppercase font-body block">
                Get in Touch
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
                Contact Us
              </h2>
              <div className="h-[2px] w-16 bg-accent mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
              {/* Card 1: Address */}
              <div className="bg-white p-8 rounded-3xl border border-secondary shadow-sm text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-bold text-dark">Our Address</h3>
                <p className="text-xs md:text-sm text-dark/75 font-body leading-relaxed font-light">
                  Cafe Brewtopia, <br />
                  Yashodhan Complex, Near YC College Road, <br />
                  Kamathipura, Guruwar Peth, <br />
                  Satara, Maharashtra 415001
                </p>
              </div>

              {/* Card 2: Contact Info */}
              <div className="bg-white p-8 rounded-3xl border border-secondary shadow-sm text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-bold text-dark">Phone & Email</h3>
                <p className="text-xs md:text-sm text-dark/75 font-body leading-relaxed font-light">
                  <strong>Phone:</strong> <a href="tel:+919763672293" className="hover:text-accent transition-colors">+91 9763672293</a> <br />
                  <strong>Email:</strong> <a href="mailto:contact@brewtopia.in" className="hover:text-accent transition-colors">contact@brewtopia.in</a>
                </p>
              </div>

              {/* Card 3: Working Hours */}
              <div className="bg-white p-8 rounded-3xl border border-secondary shadow-sm text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-bold text-dark">Working Hours</h3>
                <p className="text-xs md:text-sm text-dark/75 font-body leading-relaxed font-light">
                  Monday – Sunday <br />
                  10:00 AM – 10:00 PM <br />
                  <span className="text-accent font-semibold block mt-1">Open 7 Days a week</span>
                </p>
              </div>
            </div>

            {/* Google Map Embed container */}
            <div className="w-full h-[450px] rounded-3xl overflow-hidden shadow-lg border border-secondary relative">
              <iframe
                title="Cafe Brewtopia Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.15949509618!2d74.00067647614742!3d17.68972828375128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc239c5bb0e4a77%3A0xe54d8ec113e63fe3!2sYashodhan%20Complex!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating Buttons: WhatsApp, Reservation, Scroll-to-Top */}
      <FloatingActions />
    </>
  );
}
