"use client";
// src/app/projects/page.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Ruler, Clock, ArrowRight } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/ui";
import { projects } from "@/data";

const filters = [
  { label: "All", value: "all" },
  { label: "Budget Homes", value: "budget" },
  { label: "Modern Villas", value: "villa" },
  { label: "Kerala Traditional", value: "traditional" },
  { label: "Contemporary", value: "contemporary" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("all");

  const filtered = projects.filter((p) => {
    if (active === "all") return true;
    if (active === "ongoing") return p.status === "ongoing";
    if (active === "completed") return p.status === "completed";
    return p.category === active;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] bg-charcoal-800 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label text-gold-300 mb-4">Our Portfolio</div>
            <h1 className="font-display font-bold text-white mb-5" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              500+ Homes Built
              <br />
              <span className="text-gold-300 italic">Across Kerala</span>
            </h1>
            <p className="text-white/65 text-lg leading-relaxed">
              Every project is a testament to our craftsmanship, dedication, and the trust our clients place in us.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-20 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  active === f.value
                    ? "bg-gold-500 text-white shadow-gold"
                    : "bg-white text-steel border border-gray-200 hover:border-navy-300 hover:text-navy-600"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover shadow-card"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-navy-600/90 backdrop-blur-sm text-white text-[0.65rem] font-bold px-3 py-1 rounded-full uppercase">
                          {project.category}
                        </span>
                        {project.status === "ongoing" && (
                          <span className="bg-green-500/90 backdrop-blur-sm text-white text-[0.65rem] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            Live
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-display font-bold text-charcoal-800 text-xl mb-1 group-hover:text-navy-700 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-steel text-xs mb-4">
                        <MapPin className="w-3 h-3" /> {project.location}
                      </div>
                      <div className="flex gap-4 text-xs text-steel border-t border-gray-100 pt-4">
                        <span className="flex items-center gap-1.5"><Ruler className="w-3.5 h-3.5 text-navy-400" /> {project.area} sq.ft</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-navy-400" /> {project.duration}</span>
                        <span className="font-bold text-gold-500 ml-auto">{project.cost}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-steel">
              No projects found in this category yet.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
