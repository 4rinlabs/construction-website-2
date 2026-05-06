"use client";
// src/components/layout/Footer.tsx
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Building2, ArrowRight, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { siteConfig, services } from "@/data";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Projects", href: "/projects" },
  { label: "Floor Plans", href: "/floor-plans" },
  { label: "Cost Estimator", href: "/cost-estimator" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
  { label: "Free Consultation", href: "/consultation" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal-800 text-white relative overflow-hidden">
      {/* Gold top bar */}
      <div className="h-0.5 bg-gradient-to-r from-navy-600 via-gold-500 to-navy-600" />

      {/* Blueprint grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-100 pointer-events-none" />

      {/* Main footer content */}
      <div className="relative z-10 px-[5%] pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group mb-5">
              <div className="w-11 h-11 bg-navy-600 rounded-lg flex items-center justify-center relative overflow-hidden flex-shrink-0">
                <Building2 className="w-5 h-5 text-white" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-1 bg-gold-400 rounded-t" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-lg leading-none">Sab Builders</div>
                <div className="text-gold-400 text-[0.6rem] font-bold tracking-[0.2em] uppercase mt-0.5">Est. 2010 · Kochi</div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Kerala's No.1 Budget Home Builder. Delivering affordable, elegant, and trusted construction solutions across Kerala for 14 years.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
                { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
                { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
                { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:bg-gold-500 hover:border-gold-500 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gold-400 mb-5">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 text-gold-500/50 group-hover:text-gold-400 transition-colors" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links column */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gold-400 mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 text-gold-500/50 group-hover:text-gold-400 transition-colors" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gold-400 mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/50 leading-relaxed">{siteConfig.address}</span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex gap-3 hover:text-gold-300 transition-colors group">
                  <Phone className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/50 group-hover:text-white/80">{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex gap-3 hover:text-gold-300 transition-colors group">
                  <Mail className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/50 group-hover:text-white/80">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/50 leading-relaxed">{siteConfig.hours}</span>
              </li>
            </ul>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#25D366]/20 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Sab Builders. All rights reserved.
          </p>
          <p className="text-xs text-white/30">{siteConfig.address}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
