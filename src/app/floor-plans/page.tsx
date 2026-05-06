// src/app/floor-plans/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Layers, ArrowRight } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/ui";
import { floorPlans } from "@/data";

export const metadata: Metadata = {
  title: "Floor Plans — 2BHK, 3BHK, Duplex & Custom Kerala Home Plans",
  description:
    "Browse our library of ready-to-build home floor plans — 2BHK, 3BHK, duplex, budget, villa, and traditional Kerala nalukettu styles. Starting from ₹8.5 Lakhs.",
};

const typeLabels: Record<string, string> = {
  "2bhk": "2 BHK",
  "3bhk": "3 BHK",
  budget: "Budget",
  duplex: "Duplex",
  villa: "Premium Villa",
  traditional: "Kerala Traditional",
};

const typeColors: Record<string, string> = {
  "2bhk": "bg-navy-50 text-navy-700",
  "3bhk": "bg-blue-50 text-blue-700",
  budget: "bg-gold-50 text-gold-700",
  duplex: "bg-purple-50 text-purple-700",
  villa: "bg-orange-50 text-orange-700",
  traditional: "bg-green-50 text-green-700",
};

export default function FloorPlansPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] bg-charcoal-800 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label text-gold-300 mb-4">Plan Library</div>
            <h1 className="font-display font-bold text-white mb-5" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              Ready-to-Build
              <br />
              <span className="text-gold-300 italic">Home Plans</span>
            </h1>
            <p className="text-white/65 text-lg max-w-2xl leading-relaxed">
              Choose from our library of tested, optimized floor plans — or let our architects design
              a completely custom plan for your plot.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Plans grid */}
      <section className="py-24 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16">
            <SectionHeader
              label="Plan Catalog"
              title={<>Browse Our <span className="text-navy-600">Floor Plan Library</span></>}
              subtitle="Each plan is optimized for Kerala's climate, vastu principles, and local building regulations."
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {floorPlans.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 0.07}>
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover shadow-card flex flex-col h-full">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={plan.image}
                      alt={plan.title}
                      fill
                      className="object-cover transition-transform duration-600 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <span className={`inline-block self-start px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-3 ${typeColors[plan.type]}`}>
                      {typeLabels[plan.type]}
                    </span>
                    <h3 className="font-display font-bold text-charcoal-800 text-xl mb-3 group-hover:text-navy-700 transition-colors">
                      {plan.title}
                    </h3>

                    {/* Specs */}
                    <div className="flex gap-4 text-sm text-steel mb-4">
                      <span className="flex items-center gap-1.5">
                        <Bed className="w-4 h-4 text-navy-400" /> {plan.bedrooms} Bed
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-navy-400" /> {plan.bathrooms} Bath
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-navy-400" /> {plan.floors === 1 ? "Ground" : `G+${plan.floors - 1}`}
                      </span>
                    </div>

                    <div className="text-sm text-steel mb-2">
                      <span className="font-semibold text-charcoal-700">Area:</span> {plan.area}
                    </div>

                    <ul className="space-y-1 mb-5 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="text-xs text-steel flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <div className="text-xs text-steel uppercase tracking-wide">Starting From</div>
                        <div className="font-display font-bold text-gold-500 text-xl">{plan.startingPrice}</div>
                      </div>
                      <Link href="/consultation" className="btn-navy text-xs px-4 py-2.5">
                        Get Plan <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom plan CTA */}
      <section className="py-24 px-[5%] bg-navy-gradient text-center relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
              Don&apos;t See the Perfect Plan?
            </h2>
            <p className="text-white/65 text-base mb-8 leading-relaxed">
              We&apos;ll design a completely custom floor plan tailored exactly to your plot size,
              lifestyle preferences, budget, and vastu requirements.
            </p>
            <Link href="/consultation" className="btn-gold">
              Request Custom Plan <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
