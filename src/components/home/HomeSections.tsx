"use client";
// src/components/home/HomeSections.tsx
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shield, Clock, Award, Users, Home, Banknote, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { SectionHeader, Reveal, StatItem } from "@/components/ui";
import { stats, faqs } from "@/data";

/* ── Why Choose Section ────────────────────────────────────────────── */
const whyItems = [
  {
    icon: Banknote,
    title: "Transparent Pricing",
    desc: "No hidden costs. Detailed itemized quotes. What we quote is exactly what you pay — guaranteed in writing.",
    color: "bg-gold-50 group-hover:bg-gold-500",
    iconColor: "text-gold-500 group-hover:text-white",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "97% of projects delivered on or ahead of schedule. Our systematic project management eliminates unnecessary delays.",
    color: "bg-navy-50 group-hover:bg-navy-600",
    iconColor: "text-navy-600 group-hover:text-white",
  },
  {
    icon: Shield,
    title: "5-Year Warranty",
    desc: "Every home comes with a comprehensive 5-year structural warranty and 2-year warranty on electrical & plumbing.",
    color: "bg-green-50 group-hover:bg-green-500",
    iconColor: "text-green-600 group-hover:text-white",
  },
  {
    icon: Award,
    title: "Quality Assured",
    desc: "Premium certified building materials. Every stage undergoes rigorous quality checks by our senior engineers.",
    color: "bg-purple-50 group-hover:bg-purple-500",
    iconColor: "text-purple-600 group-hover:text-white",
  },
  {
    icon: Users,
    title: "Expert Team",
    desc: "45+ in-house professionals — architects, structural engineers, site supervisors — with 80+ years combined experience.",
    color: "bg-blue-50 group-hover:bg-blue-500",
    iconColor: "text-blue-600 group-hover:text-white",
  },
  {
    icon: Home,
    title: "Kerala-Specific Design",
    desc: "Deep expertise in local climate, soil, vastu, and Kerala building regulations for perfectly optimized homes.",
    color: "bg-orange-50 group-hover:bg-orange-500",
    iconColor: "text-orange-600 group-hover:text-white",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-28 px-[5%] bg-[#f8f7f4]">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-16">
          <SectionHeader
            label="Why Choose Us"
            title={<>The Sab Builders <span className="text-navy-600">Difference</span></>}
            subtitle="We combine 14 years of local expertise with modern construction techniques to deliver homes that exceed expectations — on time, within budget, every time."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group bg-white rounded-2xl p-8 border border-gray-100 card-hover shadow-card h-full cursor-default relative overflow-hidden">
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-navy-600 to-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  <div className={cn("w-13 h-13 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 w-12 h-12", item.color)}>
                    <Icon className={cn("w-6 h-6 transition-colors duration-300", item.iconColor)} />
                  </div>
                  <h3 className="font-bold text-charcoal-800 text-lg mb-3 group-hover:text-navy-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-steel text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ── Stats Section ──────────────────────────────────────────────────── */
export function StatsSection() {
  return (
    <section className="bg-navy-gradient relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-100" />
      <div className="relative z-10 max-w-5xl mx-auto px-[5%]">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
          {stats.map((s, i) => (
            <StatItem key={s.label} value={s.value} suffix={s.suffix} label={s.label} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Process Timeline ───────────────────────────────────────────────── */
const processSteps = [
  {
    number: "01",
    title: "Free Consultation",
    desc: "Detailed discussion about your vision, budget, and timeline. Our experts assess your plot and provide initial feasibility guidance — at zero cost.",
    color: "bg-gold-500",
  },
  {
    number: "02",
    title: "Design & Planning",
    desc: "Our architects create detailed architectural drawings, 3D elevations, and structural plans. You'll see exactly how your home looks before construction begins.",
    color: "bg-navy-600",
  },
  {
    number: "03",
    title: "Approvals & Sanctions",
    desc: "We handle all government approvals, building permits, and sanction drawings on your behalf. Zero hassle, complete compliance within 30–60 days.",
    color: "bg-gold-500",
  },
  {
    number: "04",
    title: "Construction Begins",
    desc: "Ground-breaking with a comprehensive site plan. Our experienced team starts with a strong foundation using premium certified materials.",
    color: "bg-navy-600",
  },
  {
    number: "05",
    title: "Quality Supervision",
    desc: "Daily site supervision by qualified engineers. Monthly reports with photographic evidence. Real-time WhatsApp updates keep you always informed.",
    color: "bg-gold-500",
  },
  {
    number: "06",
    title: "Key Handover",
    desc: "Final inspection, snag list clearance, and a grand key handover ceremony. Your dream home, delivered exactly as promised.",
    color: "bg-green-500",
  },
];

export function ProcessSection() {
  return (
    <section className="py-28 px-[5%] bg-[#f8f7f4] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-20 text-center">
          <SectionHeader
            label="How We Work"
            title={<>Our Proven <span className="text-navy-600">Construction Process</span></>}
            subtitle="A streamlined 6-step process that takes your project from dream to delivery with precision and transparency."
            center
          />
        </Reveal>

        <div className="relative">
          {/* Center line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400 via-navy-400 to-gold-400 -translate-x-1/2 opacity-30" />

          <div className="space-y-16">
            {processSteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.1}>
                <div className={cn("lg:grid lg:grid-cols-2 lg:gap-24 items-center", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                  {/* Content */}
                  <div className={cn("mb-6 lg:mb-0", i % 2 === 0 ? "lg:text-right" : "")}>
                    <div className={cn(
                      "inline-flex items-center justify-center w-14 h-14 rounded-2xl text-white font-display font-bold text-xl mb-4",
                      step.color,
                      i % 2 === 0 ? "lg:ml-auto lg:block" : ""
                    )}>
                      {step.number}
                    </div>
                    <h3 className="font-bold text-charcoal-800 text-xl mb-3">{step.title}</h3>
                    <p className="text-steel text-sm leading-relaxed max-w-sm lg:mx-auto">{step.desc}</p>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-4 border-gold-400 z-10" style={{ top: "auto" }} />

                  {/* Spacer for alternating layout */}
                  <div />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Before / After Slider ──────────────────────────────────────────── */
export function BeforeAfterSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pct = Math.min(Math.max(((clientX - left) / width) * 100, 2), 98);
    setSliderPos(pct);
  };

  return (
    <section className="py-28 px-[5%] bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-16 text-center">
          <SectionHeader
            label="Transformations"
            title={<>Before & After <span className="text-navy-600">Showcase</span></>}
            subtitle="Drag the slider to witness the dramatic transformation we bring to every project."
            center
          />
        </Reveal>

        <Reveal>
          <div
            ref={containerRef}
            className="relative rounded-2xl overflow-hidden cursor-col-resize select-none"
            style={{ aspectRatio: "16/7" }}
            onMouseDown={() => { isDragging.current = true; }}
            onMouseUp={() => { isDragging.current = false; }}
            onMouseLeave={() => { isDragging.current = false; }}
            onMouseMove={(e) => { if (isDragging.current) updatePosition(e.clientX); }}
            onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
          >
            {/* Before */}
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=1200&q=80"
                alt="Before construction"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Before
              </div>
            </div>

            {/* After */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
                alt="After construction"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 bg-navy-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                After
              </div>
            </div>

            {/* Divider */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white z-10"
              style={{ left: `${sliderPos}%` }}
            >
              {/* Handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center cursor-col-resize z-20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a3a8f" strokeWidth="2.5">
                  <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── FAQ Section ────────────────────────────────────────────────────── */
export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-28 px-[5%] bg-[#f8f7f4]">
      <div className="max-w-4xl mx-auto">
        <Reveal className="mb-16 text-center">
          <SectionHeader
            label="FAQs"
            title={<>Frequently Asked <span className="text-navy-600">Questions</span></>}
            subtitle="Answers to the most common questions about home construction in Kerala."
            center
          />
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div
                className={cn(
                  "bg-white rounded-2xl border transition-all duration-300 overflow-hidden",
                  open === i ? "border-navy-200 shadow-navy" : "border-gray-100 hover:border-gray-200"
                )}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={cn("font-semibold text-sm md:text-base pr-4 transition-colors", open === i ? "text-navy-700" : "text-charcoal-800")}>
                    {faq.question}
                  </span>
                  <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300", open === i ? "bg-navy-600 text-white" : "bg-gray-100 text-gray-400")}>
                    {open === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: open === i ? "auto" : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="text-steel text-sm leading-relaxed px-6 pb-6">{faq.answer}</p>
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="text-center mt-12">
          <p className="text-steel text-sm mb-4">Still have questions? We&apos;re happy to help.</p>
          <Link href="/contact" className="btn-navy inline-flex">
            Ask Us Anything <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ── CTA Banner ─────────────────────────────────────────────────────── */
export function CTABanner() {
  return (
    <section className="relative py-28 px-[5%] bg-charcoal-800 overflow-hidden text-center">
      <div className="absolute inset-0 blueprint-grid" />
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #c9973a 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-gold mb-6 inline-flex">
            <span className="pulse-dot" /> Limited Slots Available This Month
          </div>
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            Ready to Build Your
            <br />
            <span className="text-gradient-gold italic">Dream Home?</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 leading-relaxed">
            Get a free consultation with our expert architects and engineers.
            No obligation. No cost. Just honest advice.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/consultation" className="btn-gold">
              <Phone className="w-4 h-4" />
              Book Free Consultation
            </Link>
            <a href="tel:+914842000000" className="btn-outline-white">
              📞 Call: +91 484 200 0000
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Phone({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.4 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.34 1h3a2 2 0 012 1.72c.128.96.338 1.898.608 2.81m-1.42 2.12l1.87 1.87" />
    </svg>
  );
}
