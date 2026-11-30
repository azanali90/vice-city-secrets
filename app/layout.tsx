import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | GTA 6 Secrets, Easter Eggs & Guides`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US", title: SITE.name, description: SITE.description, url: SITE.url },
  twitter: { card: "summary_large_image" },
  other: {
    "google-site-verification": "94-7NLWONt3stPIz3okx0-4bhLpvg2DRxL3ViHU0aBY",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>

        {/* Ahrefs Web Analytics */}
        <Script
          id="ahrefs-analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="sCT85G42suf07RLZC6HQPw"
          strategy="afterInteractive"
        />

        <Header />
        <main id="main">{children}</main>
        <Footer />

      </body>
    </html>
  );
}
