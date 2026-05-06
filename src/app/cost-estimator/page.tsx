"use client";
// src/app/cost-estimator/page.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Calculator, ArrowRight, Info, CheckCircle2 } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/ui";

const finishRates: Record<string, { rate: number; label: string; features: string[] }> = {
  standard: {
    rate: 899,
    label: "Standard Finish",
    features: ["Ceramic floor tiles", "Emulsion wall paint", "Standard doors & windows", "Basic electrical fittings", "Standard sanitary ware"],
  },
  premium: {
    rate: 1350,
    label: "Premium Finish",
    features: ["Vitrified floor tiles", "Texture / designer paint", "UPVC windows", "Modular switches", "Branded sanitary ware"],
  },
  luxury: {
    rate: 1850,
    label: "Luxury Finish",
    features: ["Italian marble / wooden flooring", "Designer false ceiling", "Aluminum composite facades", "Smart home automation", "Premium fixtures & fittings"],
  },
};

const breakdownItems = [
  { label: "Civil Work (Foundation, Structure, Masonry)", pct: 0.45 },
  { label: "Finishing (Plastering, Tiling, Painting)", pct: 0.22 },
  { label: "Electrical & Plumbing", pct: 0.15 },
  { label: "Roofing & Waterproofing", pct: 0.08 },
  { label: "Doors, Windows & Hardware", pct: 0.06 },
  { label: "Miscellaneous & Contingency (4%)", pct: 0.04 },
];

export default function CostEstimatorPage() {
  const [area, setArea] = useState("");
  const [floors, setFloors] = useState("1");
  const [finish, setFinish] = useState("standard");
  const [result, setResult] = useState<{ min: number; max: number } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const calculate = () => {
    const errs: Record<string, string> = {};
    const a = parseFloat(area);
    if (!a || a < 300) errs.area = "Please enter a valid area (min 300 sq.ft)";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setErrors({});
    const rate = finishRates[finish].rate;
    const base = a * rate;
    setResult({ min: Math.round(base / 100000) * 100000, max: Math.round(base * 1.12 / 100000) * 100000 });
  };

  const formatLakhs = (n: number) => (n / 100000).toFixed(1) + " Lakhs";

  const baseAmount = result ? (result.min + result.max) / 2 : 0;

  return (
    <>
      <section className="relative pt-36 pb-24 px-[5%] bg-charcoal-800 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label text-gold-300 mb-4">Instant Estimate</div>
            <h1 className="font-display font-bold text-white mb-5" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              Construction Cost
              <br />
              <span className="text-gold-300 italic">Estimator</span>
            </h1>
            <p className="text-white/65 text-lg leading-relaxed">
              Get a ballpark estimate for your home construction project in under 60 seconds.
              Free, instant, and surprisingly accurate.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
              {/* Form */}
              <div className="p-8 md:p-10 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-navy-100 rounded-xl flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-navy-600" />
                  </div>
                  <h2 className="font-display font-bold text-charcoal-800 text-2xl">Enter Your Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Area */}
                  <div>
                    <label className="form-label">Built-up Area (Sq.Ft) *</label>
                    <input
                      type="number"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 1500"
                      min={300}
                      className={`form-input ${errors.area ? "border-red-400 ring-2 ring-red-100" : ""}`}
                    />
                    {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
                    <p className="text-xs text-steel mt-1.5">This is the total floor area, not plot size.</p>
                  </div>

                  {/* Floors */}
                  <div>
                    <label className="form-label">Number of Floors</label>
                    <select
                      value={floors}
                      onChange={(e) => setFloors(e.target.value)}
                      className="form-input"
                    >
                      <option value="1">Ground Floor Only</option>
                      <option value="2">Ground + 1st Floor (G+1)</option>
                      <option value="3">Ground + 2 Floors (G+2)</option>
                      <option value="4">Ground + 3 Floors (G+3)</option>
                    </select>
                  </div>
                </div>

                {/* Finish type */}
                <div className="mb-8">
                  <label className="form-label mb-4">Finish Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(finishRates).map(([key, val]) => (
                      <button
                        key={key}
                        onClick={() => setFinish(key)}
                        className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          finish === key
                            ? "border-navy-500 bg-navy-50"
                            : "border-gray-200 hover:border-navy-200"
                        }`}
                      >
                        {finish === key && (
                          <CheckCircle2 className="absolute top-3 right-3 w-4 h-4 text-navy-500" />
                        )}
                        <div className="font-bold text-charcoal-800 text-sm mb-1">{val.label}</div>
                        <div className="text-gold-500 font-bold text-lg">₹{val.rate}/sq.ft</div>
                        <ul className="mt-2 space-y-1">
                          {val.features.slice(0, 2).map((f) => (
                            <li key={f} className="text-xs text-steel">· {f}</li>
                          ))}
                        </ul>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={calculate} className="btn-gold w-full justify-center text-base py-4">
                  <Calculator className="w-5 h-5" /> Calculate My Estimate
                </button>
              </div>

              {/* Result */}
              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="p-8 md:p-10 bg-navy-gradient">
                      <div className="text-center mb-8">
                        <div className="text-white/60 text-xs uppercase tracking-[0.2em] mb-2">Estimated Construction Cost</div>
                        <div className="font-display font-bold text-white mb-1" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                          ₹{formatLakhs(result.min)} – ₹{formatLakhs(result.max)}
                        </div>
                        <div className="text-white/50 text-xs">
                          *Approximate estimate for {area} sq.ft with {finishRates[finish].label}. Final quote may vary based on site conditions & specifications.
                        </div>
                      </div>

                      {/* Breakdown */}
                      <div className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-xl p-6 mb-6">
                        <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wide">Approximate Cost Breakdown</h3>
                        <div className="space-y-3">
                          {breakdownItems.map((item) => (
                            <div key={item.label}>
                              <div className="flex justify-between text-xs text-white/70 mb-1">
                                <span>{item.label}</span>
                                <span className="text-gold-300 font-bold">₹{formatLakhs(baseAmount * item.pct)}</span>
                              </div>
                              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-gold-400 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${item.pct * 100}%` }}
                                  transition={{ delay: 0.3, duration: 0.8 }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/consultation" className="btn-gold justify-center">
                          Get Detailed Quote <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a href={`https://wa.me/919876543210?text=I%20got%20an%20estimate%20of%20₹${formatLakhs(result.min)}-₹${formatLakhs(result.max)}%20for%20${area}%20sqft.%20Please%20contact%20me.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline-white justify-center text-sm"
                        >
                          Share on WhatsApp
                        </a>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="px-8 py-5 bg-gold-50 flex items-start gap-3">
                      <Info className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-gold-700 leading-relaxed">
                        This estimate includes civil work, finishing, basic MEP, and contractor charges. It excludes plot cost, interior furniture, landscaping, and government fees.
                        Get a detailed itemized quote from our team for precise figures.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
