// src/app/page.tsx
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseSection, StatsSection, ProcessSection, BeforeAfterSection, FAQSection, CTABanner } from "@/components/home/HomeSections";
import { SectionHeader, ServiceCard, TestimonialCard, ProjectCard, Reveal } from "@/components/ui";
import { services, testimonials, projects } from "@/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sab Builders | Kerala's No.1 Budget Home Builder | Kochi",
  description:
    "Kerala's No.1 Budget Home Builder. Affordable, elegant, trusted construction solutions. Architectural Drawing, 3D Elevation, Full Construction from ₹899/sqft. Kochi, Kerala.",
};

export default function HomePage() {
  const featuredServices = services.slice(0, 3);
  const featuredProjects = projects.slice(0, 4);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Why Choose */}
      <WhyChooseSection />

      {/* Services Overview */}
      <section className="py-28 px-[5%] bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeader
              label="Our Services"
              title={<>End-to-End <span className="text-navy-600">Construction Solutions</span></>}
              subtitle="From the first drawing to the final key handover, we manage every aspect of your home construction journey."
            />
            <Link href="/services" className="btn-outline-navy flex-shrink-0 self-start md:self-auto text-sm">
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((s, i) => (
              <ServiceCard key={s.id} service={s} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Featured Projects */}
      <section className="py-28 px-[5%] bg-charcoal-800">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeader
              label="Our Portfolio"
              title={<>Featured <span style={{ color: "#e8c678" }}>Projects</span></>}
              subtitle="500+ homes delivered across Kerala. Each project tells a story of trust, craftsmanship, and client satisfaction."
              light
            />
            <Link href="/projects" className="btn-outline-white flex-shrink-0 self-start md:self-auto text-sm">
              All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} delay={i * 0.08} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <ProcessSection />

      {/* Before / After */}
      <BeforeAfterSection />

      {/* Testimonials */}
      <section className="py-28 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeader
              label="Client Reviews"
              title={<>What Our <span className="text-navy-600">Clients Say</span></>}
              subtitle="Don't take our word for it. Here's what 450+ happy homeowners say about Sab Builders."
            />
            <Link href="/testimonials" className="btn-outline-navy flex-shrink-0 self-start md:self-auto text-sm">
              All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTestimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* CTA Banner */}
      <CTABanner />
    </>
  );
}
