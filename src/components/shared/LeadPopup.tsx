"use client";
// src/components/shared/LeadPopup.tsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import Link from "next/link";

export function LeadPopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem("kc_popup_seen");
      if (!hasSeenPopup) {
        const handleScroll = () => {
          if (window.scrollY > window.innerHeight * 0.6) {
            setShow(true);
            window.removeEventListener("scroll", handleScroll);
          }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
    sessionStorage.setItem("kc_popup_seen", "1");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setSubmitted(true);
      setTimeout(handleDismiss, 2500);
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-8 left-8 z-40 w-80 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] overflow-hidden"
          initial={{ y: "120%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "120%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="h-1 bg-gradient-to-r from-gold-500 to-navy-600" />
          <div className="p-5">
            <button
              onClick={handleDismiss}
              className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {!submitted ? (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-semibold text-green-600">Available Now</span>
                </div>
                <h3 className="font-display font-bold text-charcoal-800 text-lg leading-tight mb-1">
                  Get Free Expert Advice
                </h3>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                  Our architect will call you within 2 hours — completely free!
                </p>
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-navy-600 transition-colors"
                    required
                  />
                  <button type="submit" className="btn-gold w-full justify-center text-xs py-3">
                    <Phone className="w-3.5 h-3.5" /> Call Me Back
                  </button>
                </form>
                <Link
                  href="/consultation"
                  onClick={handleDismiss}
                  className="block text-center text-xs text-navy-600 hover:text-gold-500 mt-3 transition-colors"
                >
                  Or fill the full consultation form →
                </Link>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="text-3xl mb-2">🎉</div>
                <h3 className="font-display font-bold text-charcoal-800 text-lg mb-1">
                  Request Received!
                </h3>
                <p className="text-xs text-gray-500">
                  Our team will call you within 2 hours.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
