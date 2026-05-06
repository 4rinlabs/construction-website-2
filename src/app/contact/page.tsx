"use client";
// src/app/contact/page.tsx
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui";
import { siteConfig } from "@/data";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  const contactItems = [
    {
      icon: MapPin,
      title: "Visit Our Office",
      content: siteConfig.address,
      link: "https://maps.google.com/?q=Ernakulam+North+Railway+Station",
      linkLabel: "Get Directions →",
      color: "bg-navy-50 text-navy-600",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: `${siteConfig.phone}\n${siteConfig.mobile}`,
      link: `tel:${siteConfig.phone}`,
      linkLabel: "Call Now →",
      color: "bg-gold-50 text-gold-600",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: siteConfig.email,
      link: `mailto:${siteConfig.email}`,
      linkLabel: "Send Email →",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: siteConfig.hours,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-[5%] bg-navy-gradient overflow-hidden">
        <div className="absolute inset-0 blueprint-grid" />
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <div className="section-label text-gold-300 mb-4">Get in Touch</div>
            <h1
              className="font-display font-bold text-white mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Let&apos;s Build Your
              <br />
              <span className="text-gold-300 italic">Dream Home Together</span>
            </h1>
            <p className="text-white/65 text-lg leading-relaxed">
              Visit our Kochi office or reach out online. We respond within 2 hours on working days.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-16 px-[5%] bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card card-hover">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-charcoal-800 text-base mb-2">{item.title}</h3>
                    <p className="text-steel text-sm leading-relaxed whitespace-pre-line mb-3">
                      {item.content}
                    </p>
                    {item.link && (
                      <a
                        href={item.link}
                        className="text-navy-600 text-xs font-semibold hover:text-gold-500 transition-colors"
                        target={item.link.startsWith("http") ? "_blank" : undefined}
                        rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.linkLabel}
                      </a>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-20 px-[5%] bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Reveal direction="left">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-8">
                <h2 className="font-display font-bold text-charcoal-800 text-2xl mb-2">Send Us a Message</h2>
                <p className="text-steel text-sm mb-7">We&apos;ll get back to you within 2 working hours.</p>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your full name"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="form-input"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">Service Interested In</label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="form-input"
                      >
                        <option value="">Select a service</option>
                        <option>Full Home Construction</option>
                        <option>Architectural Drawing</option>
                        <option>3D Elevation Design</option>
                        <option>Sanction Drawing</option>
                        <option>Construction Consulting</option>
                        <option>Site Supervision</option>
                        <option>Renovation</option>
                        <option>Interior Coordination</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Message</label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your project..."
                        className="form-input resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-gold w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <><Send className="w-4 h-4" /> Send Message</>
                      )}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-12 text-center"
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="font-display font-bold text-charcoal-800 text-2xl mb-2">Message Sent!</h3>
                    <p className="text-steel text-sm mb-6">
                      Thank you, {form.name}! We&apos;ll respond within 2 working hours.
                    </p>
                    <Link href="/" className="btn-navy inline-flex">Back to Home</Link>
                  </motion.div>
                )}

                {/* WhatsApp alternative */}
                <div className="mt-5 pt-5 border-t border-gray-100 text-center">
                  <p className="text-steel text-xs mb-3">Prefer instant response?</p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] hover:opacity-80 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp — Usually replies within minutes
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Map */}
            <Reveal direction="right" className="flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-card flex-1 min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.010764854047!2d76.29054!3d10.00282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582caa5f6a2a3!2sErnakulam%20North%20Railway%20Station!5e0!3m2!1sen!2sin!4v1714362000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 400 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sab Builders Office Location"
                />
              </div>

              {/* Office card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-navy-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-navy-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal-800 text-base mb-1">Sab Builders</h3>
                    <p className="text-steel text-sm leading-relaxed">{siteConfig.address}</p>
                    <p className="text-steel text-xs mt-2">{siteConfig.hours}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
