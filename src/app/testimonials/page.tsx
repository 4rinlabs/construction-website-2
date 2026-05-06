// src/app/testimonials/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { SectionHeader, TestimonialCard, Reveal, StatItem } from "@/components/ui";
import { testimonials, stats } from "@/data";

export const metadata: Metadata = {
  title: "Client Testimonials — 450+ Happy Homeowners | Sab Builders",
  description:
    "Read real reviews from 450+ happy homeowners who built their dream homes with Sab Builders. Thrissur, Kochi, Palakkad, Kozhikode and across Kerala.",
};

const ratingStats = [
  { label: "Overall Rating", value: "4.9/5", sub: "Based on 450+ reviews" },
  { label: "On-Time Delivery", value: "97%", sub: "Projects completed on schedule" },
  { label: "Would Recommend", value: "99%", sub: "Clients who refer us" },
  { label: "Quality Rating", value: "4.8/5", sub: "Material & workmanship quality" },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] overflow-hidden bg-[#f8f7f4]">
        <div className="absolute inset-0 blueprint-grid-light" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label mb-4">Happy Clients</div>
            <h1
              className="font-display font-bold text-charcoal-800 mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              450+ Happy
              <br />
              <span className="text-navy-600 italic">Homeowners</span>
            </h1>
            <p className="text-steel text-lg leading-relaxed max-w-xl">
              Real stories from real families whose dream homes we built across Kerala.
              Don&apos;t take our word for it — hear from them directly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Rating stats */}
      <section className="py-16 px-[5%] bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {ratingStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="bg-navy-700/50 px-6 py-8 text-center">
                  <div className="font-display font-bold text-white text-4xl mb-1">{s.value}</div>
                  <div className="text-gold-300 text-sm font-semibold mb-0.5">{s.label}</div>
                  <div className="text-white/40 text-xs">{s.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Overall stars */}
      <section className="py-12 px-[5%] bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-7 h-7 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <div>
              <div className="font-display font-bold text-charcoal-800 text-3xl leading-none">4.9 / 5</div>
              <div className="text-steel text-sm mt-0.5">Average rating from 450+ verified reviews</div>
            </div>
          </div>
          <Link href="/consultation" className="btn-gold flex-shrink-0">
            Join Our Happy Clients <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials grid */}
      <section className="py-24 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* Video testimonials placeholder */}
      <section className="py-24 px-[5%] bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-12 text-center">
            <SectionHeader
              label="Video Reviews"
              title={<>Hear It From <span className="text-navy-600">Our Clients</span></>}
              subtitle="Watch real video testimonials from homeowners across Kerala."
              center
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Rajesh Subramaniam", loc: "Thrissur", thumb: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" },
              { name: "Priya Menon", loc: "Kochi", thumb: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80" },
              { name: "Anoop Kumar", loc: "NRI — Dubai", thumb: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80" },
            ].map((v, i) => (
              <Reveal key={v.name} delay={i * 0.1}>
                <div className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-video bg-charcoal-800">
                  <img src={v.thumb} alt={v.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-charcoal-900/90">
                    <div className="font-semibold text-white text-sm">{v.name}</div>
                    <div className="text-white/60 text-xs">{v.loc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-[5%] bg-navy-gradient text-center relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
              Your Story Could Be Next
            </h2>
            <p className="text-white/60 mb-8">
              Join 450+ happy families. Book your free consultation today.
            </p>
            <Link href="/consultation" className="btn-gold">
              Start Your Home Journey <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
