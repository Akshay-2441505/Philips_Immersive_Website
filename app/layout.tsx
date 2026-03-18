import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://philips-immersive.vercel.app"),
  title: "Philips — Technology That Improves Lives",
  description:
    "Explore the future of healthcare through an immersive cinematic experience. Philips leads innovation in medical imaging, AI diagnostics, and connected health.",
  keywords: ["Philips", "healthcare", "innovation", "technology", "immersive", "AI diagnostics", "medical imaging"],
  authors: [{ name: "Philips" }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://philips-immersive.vercel.app",
  },
  openGraph: {
    title: "Philips — Technology That Improves Lives",
    description: "An immersive journey through Philips innovation and healthcare technology.",
    type: "website",
    url: "https://philips-immersive.vercel.app",
    siteName: "Philips Immersive",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Philips Immersive Experience" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Philips — Technology That Improves Lives",
    description: "An immersive journey through Philips innovation and healthcare technology.",
    images: ["/og-image.png"],
  },
};

// JSON-LD structured data for Organization
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Philips",
  url: "https://www.philips.com",
  logo: "https://philips-immersive.vercel.app/philips-logo.png",
  description:
    "Philips is a leading health technology company focused on improving people's health and well-being through meaningful innovation.",
  foundingDate: "1891",
  founders: [{ "@type": "Person", name: "Gerard Philips" }],
  sameAs: [
    "https://www.linkedin.com/company/philips/",
    "https://twitter.com/Philips",
    "https://www.facebook.com/philips/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Skip to main content for keyboard/screen reader users */}
        <a href="#hero" className="skip-to-content">
          Skip to main content
        </a>

        <LenisProvider>
          {children}
        </LenisProvider>

        {/* JSON-LD structured data */}
        <Script
          id="json-ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
