// src/app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeader, Reveal, StatItem } from "@/components/ui";
import { teamMembers, stats } from "@/data";

export const metadata: Metadata = {
  title: "About Us — Kerala's No.1 Budget Home Builder",
  description:
    "Learn about Sab Builders — 14 years of building trusted, affordable homes across Kerala. Our story, team, mission, and values.",
};

const values = [
  { emoji: "🎯", title: "Our Vision", desc: "Make quality construction accessible to every Kerala family regardless of budget, while maintaining the highest standards of craftsmanship." },
  { emoji: "🚀", title: "Our Mission", desc: "Deliver transparent, on-time, within-budget construction solutions that transform client dreams into reality through innovation and expertise." },
  { emoji: "💎", title: "Quality First", desc: "We never compromise on materials or workmanship. Every home meets our rigorous internal quality standards before handover." },
  { emoji: "🤝", title: "Client Trust", desc: "Complete transparency in pricing, timelines, and progress. We treat every client's investment as if it were our own." },
  { emoji: "🌿", title: "Sustainability", desc: "Incorporating eco-friendly building practices, energy efficiency, and sustainable materials in all projects for a greener Kerala." },
  { emoji: "⚡", title: "Innovation", desc: "Constantly adopting new construction technologies, materials, and design trends to deliver modern homes at competitive prices." },
];

const milestones = [
  { year: "2010", event: "Founded in Ernakulam with 3 team members and 3 first projects." },
  { year: "2013", event: "Expanded to Thrissur and Palakkad. Team grew to 15 professionals." },
  { year: "2016", event: "Launched 3D Elevation Design service. Completed 100th project." },
  { year: "2019", event: "Opened dedicated NRI services division. 250+ homes delivered." },
  { year: "2022", event: "Expanded to all 14 districts of Kerala. 400+ happy families." },
  { year: "2024", event: "500+ homes built. Ranked Kerala's No.1 Budget Home Builder." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] bg-navy-gradient overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-4xl">
          <Reveal>
            <div className="section-label text-gold-300 mb-4">Our Story</div>
            <h1 className="font-display font-bold text-white mb-5" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              Building Kerala's Best Homes
              <br />
              <span className="text-gold-300 italic">Since 2010</span>
            </h1>
            <p className="text-white/65 text-lg max-w-2xl leading-relaxed">
              From a small architectural firm in Kochi to Kerala's most trusted construction brand —
              our journey is built on trust, quality, and unwavering client satisfaction.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story section */}
      <section className="py-28 px-[5%]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                    alt="Sab Builders team"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-6 bg-gold-500 text-white p-6 rounded-2xl shadow-gold-lg">
                  <div className="font-display font-bold text-3xl leading-none">14</div>
                  <div className="text-xs font-bold uppercase tracking-widest mt-1 text-gold-100">Years of<br />Excellence</div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="section-label mb-4">Company Story</div>
              <h2 className="heading-section text-charcoal-800 mb-5">
                Built on Trust,<br /><span className="text-navy-600">Grown by Reputation</span>
              </h2>
              <p className="text-steel text-base leading-relaxed mb-5">
                Sab Builders was founded in 2010 by a group of passionate architects and engineers who believed
                that quality construction should be accessible to every family — not just the privileged few.
              </p>
              <p className="text-steel text-base leading-relaxed mb-5">
                Starting with just 3 projects in our first year in Ernakulam, we've grown to a full-service construction
                firm delivering 60+ homes annually across all major districts of Kerala. Our growth has been entirely
                organic — driven by client referrals and an uncompromising commitment to quality.
              </p>
              <p className="text-steel text-base leading-relaxed mb-8">
                Today, with a team of 45+ professionals including architects, structural engineers, site supervisors, and
                interior coordinators, we are proud to be Kerala's No.1 budget home builder.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
                {[
                  { num: "500+", label: "Projects" },
                  { num: "45+", label: "Team Members" },
                  { num: "14", label: "Districts Served" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-display font-bold text-navy-600 text-3xl leading-none">{s.num}</div>
                    <div className="text-xs text-steel uppercase tracking-wide mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-5xl mx-auto px-[5%]">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
            {stats.map((s, i) => (
              <StatItem key={s.label} value={s.value} suffix={s.suffix} label={s.label} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16 text-center">
            <SectionHeader
              label="Our Foundation"
              title={<>Vision, Mission & <span className="text-navy-600">Values</span></>}
              subtitle="The principles that guide every brick we lay and every promise we make."
              center
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-7 border border-l-4 border-l-navy-500 border-gray-100 card-hover shadow-card hover:border-l-gold-500 transition-colors duration-300">
                  <div className="text-3xl mb-4">{v.emoji}</div>
                  <h3 className="font-bold text-charcoal-800 text-lg mb-2">{v.title}</h3>
                  <p className="text-steel text-sm leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 px-[5%] bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16 text-center">
            <SectionHeader
              label="The Team"
              title={<>Meet Our <span className="text-navy-600">Expert Team</span></>}
              subtitle="45+ dedicated professionals committed to building your perfect home."
              center
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <Reveal key={member.id} delay={i * 0.1}>
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 card-hover shadow-card">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-charcoal-800 text-base">{member.name}</h3>
                    <p className="text-gold-500 text-sm font-semibold mt-0.5 mb-2">{member.role}</p>
                    <p className="text-xs text-steel">{member.qualifications} · {member.experience}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-4xl mx-auto">
          <Reveal className="mb-16 text-center">
            <SectionHeader
              label="Our Journey"
              title={<>A Timeline of <span className="text-navy-600">Growth</span></>}
              center
            />
          </Reveal>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400 to-navy-400 md:-translate-x-1/2 opacity-30" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.1}>
                  <div className={`flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} pl-16 md:pl-0`}>
                    <div className={`hidden md:flex flex-col ${i % 2 === 0 ? "items-end text-right" : "items-start"} flex-1 pt-2`}>
                      <div className="font-display font-bold text-navy-600 text-xl">{m.year}</div>
                      <p className="text-steel text-sm leading-relaxed max-w-xs">{m.event}</p>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gold-400 border-4 border-white shadow md:-translate-x-1/2 flex-shrink-0 mt-1" />

                    <div className="flex-1 md:pt-2 md:pl-4">
                      <div className="md:hidden font-display font-bold text-navy-600 text-xl mb-1">{m.year}</div>
                      <p className="text-steel text-sm leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-[5%] bg-navy-gradient text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
              Let's Build Something<br />
              <span className="text-gold-300 italic">Amazing Together</span>
            </h2>
            <p className="text-white/60 mb-8">Get your free consultation today — no obligation.</p>
            <Link href="/consultation" className="btn-gold">
              Book Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
