// src/app/blog/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { SectionHeader, Reveal } from "@/components/ui";
import { blogPosts } from "@/data";

export const metadata: Metadata = {
  title: "Blog — Construction Tips, Kerala Home Design & Cost Guides",
  description:
    "Expert articles on home construction in Kerala — budget tips, elevation trends, building permit guides, cost breakdowns, and NRI construction advice.",
};

const categories = ["All", "Construction Tips", "Design Trends", "Regulations", "Cost Guide", "NRI Guide", "Design"];

export default function BlogPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] bg-[#f8f7f4] overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-light" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label mb-4">Knowledge Hub</div>
            <h1
              className="font-display font-bold text-charcoal-800 mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Construction Tips &<br />
              <span className="text-navy-600 italic">Expert Insights</span>
            </h1>
            <p className="text-steel text-lg leading-relaxed">
              Stay informed about home construction, Kerala design trends, building regulations,
              and cost management from our team of experts.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-[5%] bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  c === "All"
                    ? "bg-navy-600 text-white"
                    : "bg-gray-100 text-steel hover:bg-navy-50 hover:text-navy-600"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Featured post */}
          <Reveal className="mb-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-card card-hover"
            >
              <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Featured
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-navy-50 text-navy-700 text-xs font-bold px-3 py-1 rounded-full">
                    {featured.category}
                  </span>
                  <span className="text-steel text-xs flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> {featured.readTime} min read
                  </span>
                </div>
                <h2 className="font-display font-bold text-charcoal-800 text-2xl md:text-3xl mb-3 leading-tight group-hover:text-navy-700 transition-colors">
                  {featured.title}
                </h2>
                <p className="text-steel text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-steel">
                    By <span className="font-semibold text-charcoal-700">{featured.author}</span> · {featured.date}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-navy-600 text-sm font-semibold group-hover:text-gold-500 transition-colors">
                    Read Article <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Rest of posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {rest.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-card card-hover h-full"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-navy-50 text-navy-700 text-[0.65rem] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                        {post.category}
                      </span>
                      <span className="text-steel text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime} min
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-charcoal-800 text-lg mb-2 leading-tight group-hover:text-navy-700 transition-colors flex-1">
                      {post.title}
                    </h3>
                    <p className="text-steel text-sm leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                      <div className="text-xs text-steel">{post.date}</div>
                      <span className="inline-flex items-center gap-1 text-navy-600 text-xs font-semibold group-hover:text-gold-500 transition-colors">
                        Read <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <div className="section-label-center mb-4">Newsletter</div>
            <h2 className="font-display font-bold text-charcoal-800 text-3xl mb-3">
              Get Construction Tips in Your Inbox
            </h2>
            <p className="text-steel mb-8">
              Join 2,000+ readers who get our weekly construction tips, cost guides, and design inspiration.
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="form-input flex-1"
              />
              <button className="btn-navy flex-shrink-0">Subscribe</button>
            </div>
            <p className="text-xs text-steel mt-3">No spam. Unsubscribe anytime.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
