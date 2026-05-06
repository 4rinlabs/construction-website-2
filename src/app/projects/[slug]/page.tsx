// src/app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Ruler, Clock, Star, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/ui";
import { projects } from "@/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — ${project.location} | Sab Builders`,
    description: project.description,
  };
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.id !== project.id && p.category === project.category).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 h-[60vh] min-h-[480px] flex items-end overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/95 via-charcoal-900/30 to-transparent" />

        <div className="relative z-10 w-full px-[5%] pb-12">
          <div className="max-w-4xl">
            <Link href="/projects" className="inline-flex items-center gap-2 text-white/60 text-sm hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="bg-navy-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                {project.category}
              </span>
              {project.status === "ongoing" && (
                <span className="bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> Ongoing
                </span>
              )}
            </div>
            <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-2">{project.title}</h1>
            <div className="flex items-center gap-1.5 text-white/70 text-sm">
              <MapPin className="w-4 h-4" /> {project.location}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-[5%]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main */}
            <div className="lg:col-span-2">
              <Reveal>
                <h2 className="font-display font-bold text-charcoal-800 text-2xl mb-4">Project Overview</h2>
                <p className="text-steel leading-relaxed mb-8">{project.description}</p>
              </Reveal>

              {/* Gallery */}
              {project.gallery.length > 1 && (
                <Reveal delay={0.1}>
                  <h3 className="font-bold text-charcoal-800 text-lg mb-4">Project Gallery</h3>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {project.gallery.map((img, i) => (
                      <div key={i} className={`relative rounded-xl overflow-hidden ${i === 0 ? "col-span-2 aspect-[16/7]" : "aspect-square"}`}>
                        <Image src={img} alt={`${project.title} ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              {/* Materials */}
              <Reveal delay={0.15}>
                <h3 className="font-bold text-charcoal-800 text-lg mb-4">Materials Used</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.materials.map((m) => (
                    <span key={m} className="flex items-center gap-1.5 bg-navy-50 text-navy-700 px-3 py-1.5 rounded-full text-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {m}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Client review */}
              {project.clientReview && (
                <Reveal delay={0.2}>
                  <div className="bg-[#f8f7f4] rounded-2xl p-7 border border-gray-100">
                    <h3 className="font-bold text-charcoal-800 text-lg mb-4">Client Review</h3>
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: project.clientReview.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                      ))}
                    </div>
                    <p className="text-steel italic leading-relaxed mb-4">&ldquo;{project.clientReview.text}&rdquo;</p>
                    <div className="font-semibold text-charcoal-800 text-sm">{project.clientReview.name}</div>
                    <div className="text-xs text-steel">{project.clientReview.location}</div>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <Reveal direction="right">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sticky top-24">
                  <h3 className="font-bold text-charcoal-800 text-lg mb-5">Project Details</h3>

                  {[
                    { label: "Location", value: project.location, icon: <MapPin className="w-4 h-4 text-gold-500" /> },
                    { label: "Built-up Area", value: `${project.area} sq.ft`, icon: <Ruler className="w-4 h-4 text-gold-500" /> },
                    { label: "Construction Time", value: project.duration, icon: <Clock className="w-4 h-4 text-gold-500" /> },
                    { label: "Project Cost", value: project.cost, icon: <span className="text-gold-500 font-bold text-sm">₹</span> },
                    { label: "Year", value: project.year.toString(), icon: <span className="text-gold-500 font-bold text-sm">#</span> },
                  ].map((detail) => (
                    <div key={detail.label} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                      <div className="w-8 h-8 bg-navy-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        {detail.icon}
                      </div>
                      <div>
                        <div className="text-xs text-steel uppercase tracking-wide">{detail.label}</div>
                        <div className="font-semibold text-charcoal-800 text-sm">{detail.value}</div>
                      </div>
                    </div>
                  ))}

                  <Link href="/consultation" className="btn-gold w-full justify-center mt-6">
                    Start a Similar Project <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="font-display font-bold text-charcoal-800 text-2xl mb-8">Similar Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link key={p.id} href={`/projects/${p.slug}`} className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover shadow-card">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-charcoal-800 text-base group-hover:text-navy-700 transition-colors">{p.title}</h3>
                      <p className="text-xs text-steel mt-1">{p.location} · {p.area} sq.ft · {p.cost}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
