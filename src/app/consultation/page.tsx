"use client";
// src/app/consultation/page.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Phone, Shield, Clock, Star } from "lucide-react";
import { Reveal } from "@/components/ui";
import { siteConfig } from "@/data";

const trustPoints = [
  { icon: Shield, text: "100% free — no obligation" },
  { icon: Clock, text: "Response within 2 hours" },
  { icon: Phone, text: "Personal call from our architect" },
  { icon: Star, text: "Trusted by 450+ families" },
];

export default function ConsultationPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    location: "", plotSize: "", budget: "",
    homeType: "", floors: "", timeline: "",
    requirements: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitted(true);
    setLoading(false);
  };

  const step1Valid = form.name && form.phone;
  const step2Valid = form.location && form.budget;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-[5%] overflow-hidden bg-gradient-to-br from-gold-600 via-gold-500 to-gold-400">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label text-white/80 mb-4" style={{ color: "rgba(255,255,255,0.8)" }}>
              Free Consultation
            </div>
            <h1
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Book Your Free
              <br />Expert Consultation
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Talk to our architects and engineers at zero cost. Get professional advice tailored
              to your plot, budget, and dream home vision.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/90 text-sm">
                  <Icon className="w-4 h-4" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Form section */}
      <section className="py-20 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
                  {/* Progress bar */}
                  <div className="h-1.5 bg-gray-100">
                    <motion.div
                      className="h-full bg-gradient-to-r from-gold-500 to-navy-500 rounded-full"
                      animate={{ width: `${(step / 3) * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>

                  {/* Step indicator */}
                  <div className="flex items-center gap-2 px-8 pt-6">
                    {[1, 2, 3].map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                          step >= s ? "bg-navy-600 text-white" : "bg-gray-100 text-gray-400"
                        }`}>
                          {step > s ? "✓" : s}
                        </div>
                        {s < 3 && <div className={`flex-1 h-px w-8 ${step > s ? "bg-navy-400" : "bg-gray-200"}`} />}
                      </div>
                    ))}
                    <span className="ml-auto text-xs text-steel">Step {step} of 3</span>
                  </div>

                  <div className="p-8">
                    {/* Step 1 — Personal Details */}
                    {step === 1 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                        <div>
                          <h2 className="font-display font-bold text-charcoal-800 text-2xl mb-1">
                            Tell Us About Yourself
                          </h2>
                          <p className="text-steel text-sm">We&apos;ll use this to get in touch with you.</p>
                        </div>
                        <div>
                          <label className="form-label">Full Name *</label>
                          <input type="text" value={form.name} onChange={(e) => update("name", e.target.value)}
                            placeholder="Your full name" className="form-input" required />
                        </div>
                        <div>
                          <label className="form-label">Phone Number *</label>
                          <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                            placeholder="+91 XXXXX XXXXX" className="form-input" required />
                        </div>
                        <div>
                          <label className="form-label">Email Address</label>
                          <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
                            placeholder="your@email.com" className="form-input" />
                        </div>
                        <button
                          onClick={() => step1Valid && setStep(2)}
                          disabled={!step1Valid}
                          className="btn-gold w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Next: Project Details →
                        </button>
                      </motion.div>
                    )}

                    {/* Step 2 — Project Details */}
                    {step === 2 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                        <div>
                          <h2 className="font-display font-bold text-charcoal-800 text-2xl mb-1">
                            Your Project Details
                          </h2>
                          <p className="text-steel text-sm">Help us understand your requirements.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="form-label">Location / District *</label>
                            <input type="text" value={form.location} onChange={(e) => update("location", e.target.value)}
                              placeholder="e.g. Thrissur" className="form-input" />
                          </div>
                          <div>
                            <label className="form-label">Plot Size (Cents)</label>
                            <input type="number" value={form.plotSize} onChange={(e) => update("plotSize", e.target.value)}
                              placeholder="e.g. 8" className="form-input" />
                          </div>
                        </div>
                        <div>
                          <label className="form-label">Budget Range *</label>
                          <select value={form.budget} onChange={(e) => update("budget", e.target.value)} className="form-input">
                            <option value="">Select budget range</option>
                            <option>Below ₹15 Lakhs</option>
                            <option>₹15 – 25 Lakhs</option>
                            <option>₹25 – 40 Lakhs</option>
                            <option>₹40 – 60 Lakhs</option>
                            <option>Above ₹60 Lakhs</option>
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="form-label">Home Type</label>
                            <select value={form.homeType} onChange={(e) => update("homeType", e.target.value)} className="form-input">
                              <option value="">Select type</option>
                              <option>Budget 2BHK</option>
                              <option>Budget 3BHK</option>
                              <option>Modern Villa</option>
                              <option>Kerala Traditional</option>
                              <option>Duplex</option>
                              <option>Renovation</option>
                            </select>
                          </div>
                          <div>
                            <label className="form-label">Timeline</label>
                            <select value={form.timeline} onChange={(e) => update("timeline", e.target.value)} className="form-input">
                              <option value="">When to start?</option>
                              <option>Within 1 month</option>
                              <option>1–3 months</option>
                              <option>3–6 months</option>
                              <option>6+ months</option>
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button onClick={() => setStep(1)} className="btn-outline-navy flex-1 justify-center">← Back</button>
                          <button
                            onClick={() => step2Valid && setStep(3)}
                            disabled={!step2Valid}
                            className="btn-gold flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Next: Final Step →
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3 — Additional Info */}
                    {step === 3 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                        <div>
                          <h2 className="font-display font-bold text-charcoal-800 text-2xl mb-1">
                            Anything Else?
                          </h2>
                          <p className="text-steel text-sm">Tell us your dream — we&apos;ll make it happen.</p>
                        </div>
                        <div>
                          <label className="form-label">Additional Requirements</label>
                          <textarea
                            rows={5}
                            value={form.requirements}
                            onChange={(e) => update("requirements", e.target.value)}
                            placeholder="Tell us your dream home vision, special requirements, vastu preferences, materials you prefer..."
                            className="form-input resize-y"
                          />
                        </div>

                        {/* Summary */}
                        <div className="bg-navy-50 rounded-xl p-5 text-sm space-y-2">
                          <div className="font-bold text-navy-700 mb-3 uppercase tracking-wide text-xs">Your Consultation Summary</div>
                          {[
                            { label: "Name", val: form.name },
                            { label: "Phone", val: form.phone },
                            { label: "Location", val: form.location },
                            { label: "Budget", val: form.budget },
                            { label: "Home Type", val: form.homeType || "Not specified" },
                          ].map(({ label, val }) => (
                            <div key={label} className="flex justify-between">
                              <span className="text-steel">{label}</span>
                              <span className="font-semibold text-charcoal-700">{val}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-3">
                          <button onClick={() => setStep(2)} className="btn-outline-navy flex-1 justify-center">← Back</button>
                          <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="btn-gold flex-1 justify-center disabled:opacity-60"
                          >
                            {loading ? (
                              <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Booking...</>
                            ) : (
                              <><Phone className="w-4 h-4" /> Book Consultation</>
                            )}
                          </button>
                        </div>
                        <p className="text-center text-xs text-steel">
                          🔒 Your information is 100% private. We never share your details.
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-card p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
                </motion.div>
                <h2 className="font-display font-bold text-charcoal-800 text-3xl mb-3">
                  Consultation Booked!
                </h2>
                <p className="text-steel mb-2">
                  Thank you, <strong>{form.name}</strong>! Your request has been received.
                </p>
                <p className="text-steel text-sm mb-8">
                  Our architect will call you at <strong>{form.phone}</strong> within 2 working hours.
                </p>

                <div className="bg-[#f8f7f4] rounded-xl p-5 mb-8 text-sm text-left space-y-2">
                  <div className="font-bold text-charcoal-700 mb-2">What happens next?</div>
                  {["Our architect reviews your requirements", "You receive a call within 2 hours", "Free 30-min expert consultation", "Receive a custom quote (if interested)"].map((s, i) => (
                    <div key={i} className="flex items-center gap-3 text-steel">
                      <div className="w-6 h-6 rounded-full bg-navy-600 text-white text-xs flex items-center justify-center flex-shrink-0">{i + 1}</div>
                      {s}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold justify-center"
                  >
                    Chat on WhatsApp
                  </a>
                  <Link href="/" className="btn-outline-navy justify-center">Back to Home</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
