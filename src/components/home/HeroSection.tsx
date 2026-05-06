"use client";
// src/components/home/HeroSection.tsx
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Play } from "lucide-react";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85"
          alt="Modern luxury home Sab Builders"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* Hero overlay */}
      <div className="absolute inset-0 z-[1] hero-overlay" />

      {/* Blueprint grid overlay */}
      <div className="absolute inset-0 z-[2] blueprint-grid" />

      {/* Gold glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none z-[2]"
        style={{ background: "radial-gradient(circle, rgba(201,151,58,0.18) 0%, transparent 70%)" }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 px-[5%] pt-32 pb-24 w-full max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{ opacity }}
      >
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <div className="badge-gold mb-7 inline-flex">
              <span className="pulse-dot" />
              Kerala's No.1 Budget Home Builder
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-white leading-[1.04] tracking-tight mb-6"
            style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}
          >
            Build Your Dream
            <br />
            Home With{" "}
            <span className="text-gradient-gold italic">Confidence</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl"
          >
            Affordable. Elegant. Trusted Construction Solutions Across Kerala.
            From blueprints to keys — we build homes that last generations.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <Link href="/consultation" className="btn-gold text-sm">
              <Phone className="w-4 h-4" />
              Get Free Consultation
            </Link>
            <Link href="/projects" className="btn-outline-white text-sm">
              <Play className="w-4 h-4" />
              View Projects
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-5 mt-12 pt-10 border-t border-white/15"
          >
            {[
              { num: "500+", label: "Homes Built" },
              { num: "14 Yrs", label: "Experience" },
              { num: "₹899", label: "Per Sq.Ft Onwards" },
              { num: "5 Yr", label: "Warranty" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="font-display font-bold text-gold-300 text-2xl leading-none">{s.num}</span>
                <span className="text-white/50 text-[0.7rem] uppercase tracking-widest mt-1">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/30 text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-white/20 overflow-hidden relative">
          <div className="absolute w-full bg-gold-400 animate-scroll-down" style={{ height: "40%" }} />
        </div>
      </div>
    </section>
  );
}
