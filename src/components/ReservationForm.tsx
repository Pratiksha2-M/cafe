"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, Mail, Phone, User, CheckCircle2, X } from "lucide-react";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        date: "",
        time: "",
        guests: "2",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div className="relative">
            <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
              Your Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="relative">
            <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
              <input
                type="tel"
                name="phone"
                required
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit phone number"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Email */}
          <div className="relative">
            <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="relative">
            <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
              Number of Guests
            </label>
            <div className="relative">
              <Users className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark appearance-none cursor-pointer"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6+ Guests</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Date */}
          <div className="relative">
            <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
              Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
              <input
                type="date"
                name="date"
                required
                min={new Date().toISOString().split("T")[0]}
                value={formData.date}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark"
              />
            </div>
          </div>

          {/* Time */}
          <div className="relative">
            <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
              Preferred Time
            </label>
            <div className="relative">
              <Clock className="absolute left-4 top-3.5 w-4 h-4 text-dark/40" />
              <input
                type="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark"
              />
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="relative">
          <label className="text-xs font-semibold text-dark/70 uppercase tracking-wider block mb-1.5 font-body">
            Special Requests / Birthday Celebrations
          </label>
          <textarea
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="E.g., birthday celebration setup needed, table near snooker area, high chair for kids..."
            className="w-full px-4 py-3 rounded-xl border border-dark/10 bg-white/50 focus:bg-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm font-body text-dark resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 rounded-xl bg-dark text-white font-semibold tracking-wider hover:bg-accent focus:outline-none transition-all duration-300 font-body relative overflow-hidden flex items-center justify-center space-x-2 disabled:opacity-75 disabled:cursor-not-allowed group shadow hover:shadow-lg"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span>Reserve Table</span>
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </>
          )}
        </button>
      </form>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccess(false)}
              className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full relative z-10 shadow-2xl text-center border border-secondary"
            >
              <button
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 text-dark/40 hover:text-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-accent" />
                </div>
              </div>

              <h3 className="font-heading text-2xl font-bold text-dark mb-2">
                Table Reserved!
              </h3>
              <p className="text-sm text-dark/70 font-body mb-6 leading-relaxed">
                Thank you! Your table reservation has been requested. We will send a confirmation email and SMS shortly to verify your details.
              </p>

              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-3 bg-dark hover:bg-accent text-white font-semibold rounded-xl transition-all duration-300 font-body"
              >
                Awesome
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
