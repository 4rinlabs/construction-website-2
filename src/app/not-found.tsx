// src/app/not-found.tsx
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] flex items-center justify-center px-[5%]">
      <div className="text-center max-w-lg">
        <div className="font-display font-bold text-navy-600 mb-4" style={{ fontSize: "8rem", lineHeight: 1 }}>
          404
        </div>
        <h1 className="font-display font-bold text-charcoal-800 text-3xl mb-3">
          Page Not Found
        </h1>
        <p className="text-steel mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us help you find what you need.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-gold">
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link href="/contact" className="btn-outline-navy">
            <ArrowLeft className="w-4 h-4" /> Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
