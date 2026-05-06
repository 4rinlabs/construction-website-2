"use client";
// src/components/ui/index.tsx  — shared reusable UI building blocks

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, MapPin, Ruler, Clock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service, Testimonial, Project } from "@/types";

/* ── Section Header ───────────────────────────────────────────────── */
interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeader({ label, title, subtitle, center, light, className }: SectionHeaderProps) {
  return (
    <div className={cn(center && "text-center", className)}>
      <div className={cn(center ? "section-label-center" : "section-label", light ? "text-gold-300" : "")}>
        {label}
      </div>
      <h2 className={cn("heading-section mt-3 mb-4", light ? "text-white" : "text-charcoal-800")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-base leading-relaxed max-w-2xl", center && "mx-auto", light ? "text-white/60" : "text-steel")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Reveal Wrapper ───────────────────────────────────────────────── */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string;
}

export function Reveal({ children, delay = 0, direction = "up", className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const initial = {
    up: { opacity: 0, y: 36 },
    left: { opacity: 0, x: -40 },
    right: { opacity: 0, x: 40 },
  }[direction];

  const animate = {
    up: { opacity: isInView ? 1 : 0, y: isInView ? 0 : 36 },
    left: { opacity: isInView ? 1 : 0, x: isInView ? 0 : -40 },
    right: { opacity: isInView ? 1 : 0, x: isInView ? 0 : 40 },
  }[direction];

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Animated Counter ─────────────────────────────────────────────── */
interface CounterProps {
  to: number;
  suffix?: string;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({ to, suffix = "", className, duration = 2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useSpring(count, { stiffness: 80, damping: 20 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (isInView) count.set(to);
  }, [isInView, count, to]);

  useEffect(() => {
    return rounded.on("change", (v) => setDisplay(Math.floor(v).toString()));
  }, [rounded]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/* ── Service Card ─────────────────────────────────────────────────── */
interface ServiceCardProps {
  service: Service;
  delay?: number;
}

export function ServiceCard({ service, delay = 0 }: ServiceCardProps) {
  return (
    <Reveal delay={delay}>
      <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover shadow-card h-full flex flex-col">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {service.startingPrice && (
            <div className="absolute top-4 right-4 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              From {service.startingPrice}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-display font-bold text-charcoal-800 text-xl mb-2 group-hover:text-navy-700 transition-colors">
            {service.title}
          </h3>
          <p className="text-steel text-sm leading-relaxed mb-4 flex-1">
            {service.description}
          </p>

          {/* Benefits */}
          <ul className="space-y-1.5 mb-5">
            {service.benefits.slice(0, 3).map((b) => (
              <li key={b} className="flex items-center gap-2 text-xs text-steel">
                <CheckCircle2 className="w-3.5 h-3.5 text-navy-500 flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>

          <Link
            href={`/services#${service.slug}`}
            className="inline-flex items-center gap-1.5 text-navy-600 text-sm font-semibold hover:text-gold-500 transition-colors group/link"
          >
            Learn More
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>

        {/* Top border accent */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-navy-600 to-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </Reveal>
  );
}

/* ── Testimonial Card ─────────────────────────────────────────────── */
interface TestimonialCardProps {
  testimonial: Testimonial;
  delay?: number;
}

export function TestimonialCard({ testimonial, delay = 0 }: TestimonialCardProps) {
  return (
    <Reveal delay={delay}>
      <div className="group bg-white rounded-2xl p-7 border border-gray-100 card-hover shadow-card h-full flex flex-col">
        {/* Stars */}
        <div className="flex gap-1 mb-5">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
          ))}
        </div>

        {/* Quote */}
        <div className="relative flex-1">
          <div className="font-display text-5xl text-navy-100 absolute -top-3 -left-1 leading-none select-none">
            "
          </div>
          <p className="text-steel text-[0.9rem] leading-relaxed italic pl-4">
            {testimonial.text}
          </p>
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
          <div className="w-11 h-11 rounded-full bg-navy-100 flex items-center justify-center font-bold text-navy-600 text-sm flex-shrink-0">
            {testimonial.avatar}
          </div>
          <div>
            <div className="font-semibold text-charcoal-800 text-sm">{testimonial.name}</div>
            <div className="text-xs text-steel">{testimonial.location}</div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-xs text-gold-500 font-semibold">{testimonial.project}</div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Project Card ─────────────────────────────────────────────────── */
interface ProjectCardProps {
  project: Project;
  delay?: number;
  featured?: boolean;
}

export function ProjectCard({ project, delay = 0, featured }: ProjectCardProps) {
  return (
    <Reveal delay={delay} className={featured ? "md:col-span-2 md:row-span-2" : ""}>
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block rounded-2xl overflow-hidden cursor-pointer"
        style={{ aspectRatio: featured ? "16/9" : "4/3" }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Category tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-navy-600/90 backdrop-blur-sm text-white text-[0.65rem] font-bold px-3 py-1 rounded-full uppercase tracking-wide capitalize">
            {project.category}
          </span>
        </div>

        {/* Status tag */}
        {project.status === "ongoing" && (
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-green-500/90 backdrop-blur-sm text-white text-[0.65rem] font-bold px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Ongoing
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/95 via-charcoal-900/30 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
          <h3 className="font-display font-bold text-white text-xl leading-tight mb-1">
            {project.title}
          </h3>
          <div className="flex items-center gap-1.5 text-white/70 text-xs mb-3">
            <MapPin className="w-3 h-3" /> {project.location}
          </div>
          <div className="flex gap-4 text-xs text-white/60 mb-4">
            <span className="flex items-center gap-1">
              <Ruler className="w-3 h-3" /> {project.area} sq.ft
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {project.duration}
            </span>
            <span className="font-semibold text-gold-300">{project.cost}</span>
          </div>
          <div className="flex items-center gap-1.5 text-gold-300 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            View Project <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ── Stats Bar ────────────────────────────────────────────────────── */
interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  delay?: number;
}

export function StatItem({ value, suffix, label, delay = 0 }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="text-center py-10 px-4">
      <div className="stat-number text-5xl md:text-6xl text-white font-bold mb-2 leading-none">
        {isInView ? <AnimatedCounter to={value} suffix={suffix} /> : `0${suffix}`}
      </div>
      <div className="text-white/50 text-xs uppercase tracking-widest font-medium">{label}</div>
    </div>
  );
}
