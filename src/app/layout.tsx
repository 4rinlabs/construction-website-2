// src/app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/shared/WhatsAppFloat";
import { LeadPopup } from "@/components/shared/LeadPopup";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { LoadingScreen } from "@/components/shared/LoadingScreen";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://keralaconstruction.in"),
  title: {
    default: "Sab Builders | Kerala's No.1 Budget Home Builder | Kochi",
    template: "%s | Sab Builders",
  },
  description:
    "Kerala's No.1 Budget Home Builder. Affordable, elegant, trusted construction solutions. Architectural Drawing, 3D Elevation, Full Construction from ₹899/sqft. Kochi, Kerala.",
  keywords: [
    "budget home builder Kerala",
    "construction company Kochi",
    "architectural drawing Kerala",
    "3D elevation design Kochi",
    "home construction Kerala",
    "sanction drawing Kerala",
    "construction company Ernakulam",
    "home builders Thrissur",
    "Kerala house construction cost",
    "best construction company Kerala",
  ],
  authors: [{ name: "Sab Builders" }],
  creator: "Sab Builders",
  publisher: "Sab Builders",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://keralaconstruction.in",
    siteName: "Sab Builders",
    title: "Sab Builders | Kerala's No.1 Budget Home Builder",
    description:
      "Affordable. Elegant. Trusted Construction Solutions Across Kerala. Starting from ₹899/sqft.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sab Builders - Premium Home Builders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sab Builders | Budget Home Builder Kerala",
    description: "Kerala's No.1 Budget Home Builder. Starting ₹899/sqft.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large" },
  },
  verification: {
    google: "your-google-verification-token",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://keralaconstruction.in",
  name: "Sab Builders",
  description: "Kerala's No.1 Budget Home Builder",
  url: "https://keralaconstruction.in",
  telephone: "+91-484-200-0000",
  email: "info@keralaconstruction.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opposite North Railway Station, Ernakulam",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    postalCode: "682018",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "10.003",
    longitude: "76.291",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "450",
  },
  priceRange: "₹₹",
  servesCuisine: null,
  hasMap: "https://maps.google.com/?q=Ernakulam+North+Railway+Station",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1a3a8f" />
        <meta name="geo.region" content="IN-KL" />
        <meta name="geo.placename" content="Kochi, Kerala" />
        <meta name="geo.position" content="10.003;76.291" />
        <meta name="ICBM" content="10.003, 76.291" />
      </head>
      <body className="antialiased">
        <LoadingScreen />
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <LeadPopup />
      </body>
    </html>
  );
}
