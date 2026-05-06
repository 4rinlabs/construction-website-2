"use client";
// src/components/layout/Navbar.tsx
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Phone, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, siteConfig } from "@/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const showDark = scrolled || !isHome;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
          showDark
            ? "bg-white/97 backdrop-blur-2xl shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
            : "bg-transparent"
        )}
      >
        {/* Top bar — only on desktop, only when scrolled */}
        <div
          className={cn(
            "hidden lg:flex items-center justify-between px-[5%] py-1.5 text-xs border-b transition-all duration-300",
            showDark
              ? "border-gray-100 text-gray-500"
              : "border-white/10 text-white/60"
          )}
        >
          <span>
            Kochi&apos;s Trusted Builders Since 2010 · Serving All 14 Districts of Kerala
          </span>
          <a
            href={`tel:${siteConfig.phone}`}
            className={cn(
              "flex items-center gap-1.5 font-medium transition-colors",
              showDark ? "text-navy-600 hover:text-gold-500" : "text-white/80 hover:text-gold-300"
            )}
          >
            <Phone className="w-3 h-3" />
            {siteConfig.phone}
          </a>
        </div>

        {/* Main navbar */}
        <nav className="flex items-center justify-between px-[5%] h-[68px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-navy-600 rounded-lg flex items-center justify-center relative overflow-hidden flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Building2 className="w-5 h-5 text-white" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-1 bg-gold-400 rounded-t" />
            </div>
            <div className="leading-tight">
              <div
                className={cn(
                  "font-display font-bold text-[1.1rem] leading-none transition-colors duration-300",
                  showDark ? "text-charcoal-800" : "text-white"
                )}
              >
                Sab Builders
              </div>
              <div className="text-gold-500 text-[0.6rem] font-bold tracking-[0.2em] uppercase mt-0.5">
                Est. 2010 · Kochi
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.children ? (
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      showDark
                        ? "text-charcoal-600 hover:text-navy-600 hover:bg-navy-50"
                        : "text-white/85 hover:text-white hover:bg-white/10",
                      pathname.startsWith(item.href) &&
                        (showDark ? "text-navy-600 bg-navy-50" : "text-white bg-white/10")
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        activeDropdown === item.label && "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      showDark
                        ? "text-charcoal-600 hover:text-navy-600 hover:bg-navy-50"
                        : "text-white/85 hover:text-white hover:bg-white/10",
                      pathname === item.href &&
                        (showDark ? "text-navy-600 bg-navy-50" : "text-white bg-white/10")
                    )}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Mega Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-card-hover border border-gray-100 overflow-hidden"
                    >
                      <div className="p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="group flex flex-col px-3 py-2.5 rounded-lg hover:bg-navy-50 transition-colors duration-150"
                          >
                            <span className="text-sm font-semibold text-charcoal-800 group-hover:text-navy-600 transition-colors">
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="text-xs text-gray-400 mt-0.5 leading-tight">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                      <div className="px-4 py-3 bg-navy-50 border-t border-gray-100">
                        <Link
                          href="/consultation"
                          className="text-xs font-bold text-navy-600 hover:text-gold-500 transition-colors uppercase tracking-wide"
                        >
                          Book Free Consultation →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/consultation"
              className="btn-gold text-xs px-5 py-2.5"
            >
              Free Consultation
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors",
              showDark ? "text-charcoal-800 hover:bg-gray-100" : "text-white hover:bg-white/10"
            )}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[68px] inset-x-0 z-[99] bg-white shadow-xl border-t border-gray-100 max-h-[85vh] overflow-y-auto"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-colors",
                      pathname === item.href
                        ? "bg-navy-50 text-navy-600"
                        : "text-charcoal-700 hover:bg-gray-50"
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-0.5 pb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-xs text-gray-500 hover:text-navy-600 rounded-lg hover:bg-navy-50 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 pb-2 space-y-2">
                <a href={`tel:${siteConfig.phone}`} className="btn-outline-navy w-full justify-center text-xs">
                  <Phone className="w-3.5 h-3.5" /> {siteConfig.phone}
                </a>
                <Link href="/consultation" className="btn-gold w-full justify-center text-xs">
                  Book Free Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
