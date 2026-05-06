// src/app/services/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/ui";
import { services } from "@/data";

export const metadata: Metadata = {
  title: "Our Services — Architectural Drawing, 3D Elevation, Construction & More",
  description:
    "Complete home construction services: Architectural Drawing, Sanction Drawing, 3D Elevation, Consulting, Supervision, Construction, Renovation, Interior Coordination.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] bg-navy-gradient overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label text-gold-300 mb-4">What We Offer</div>
            <h1 className="font-display font-bold text-white mb-5" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              Comprehensive<br />
              <span className="text-gold-300 italic">Construction Services</span>
            </h1>
            <p className="text-white/65 text-lg max-w-2xl leading-relaxed">
              From the first architectural drawing to the final key — every service you need under one trusted roof.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={0.05}>
                <div
                  id={service.slug}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
                >
                  {/* Image */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    {service.startingPrice && (
                      <div className="absolute top-4 left-4 bg-gold-500 text-white text-sm font-bold px-4 py-2 rounded-xl">
                        Starting from {service.startingPrice}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div>
                    <div className="w-12 h-1 bg-gradient-to-r from-navy-600 to-gold-500 rounded mb-5" />
                    <h2 className="font-display font-bold text-charcoal-800 text-3xl mb-4">{service.title}</h2>
                    <p className="text-steel leading-relaxed mb-6">{service.description}</p>

                    <div className="bg-white rounded-xl p-6 border border-gray-100 mb-6">
                      <h3 className="font-bold text-charcoal-800 text-sm uppercase tracking-wide mb-4">
                        What's Included
                      </h3>
                      <ul className="space-y-2.5">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-3">
                            <CheckCircle2 className="w-4 h-4 text-navy-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-steel">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href="/consultation" className="btn-gold">
                      Get a Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {i < services.length - 1 && (
                  <div className="border-t border-gray-200 mt-16" />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-[5%] bg-charcoal-800 text-center relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-white/60 mb-8">
              Our experts will guide you to the right services for your project. Book a free 30-minute consultation.
            </p>
            <Link href="/consultation" className="btn-gold">
              Book Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
