import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import "./globals.css";
import { tiers } from "@/lib/pricing";
import { localBusinessJsonLd, siteUrl } from "@/lib/seo";

// next/font self-hosts the font at build time: no runtime request to Google, no layout shift.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Title under ~60 characters and description under ~155, so Google does not cut them off in results.
const title = "Mobile Euro Oil Change Westchester | Quick Mobile Euro Lube";
const description = `Mobile full-synthetic oil changes for BMW, Mercedes, Audi, VW and Porsche in Westchester. Free waterless wash, from $${Math.min(...tiers.map((t) => t.price))}. Roadside help too.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // "./" resolves to each page's own URL, so every page gets a correct canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Quick Mobile Euro Lube",
    locale: "en_US",
    title,
    description,
    images: [{ url: "/apple-icon.png", width: 180, height: 180, alt: "Quick Mobile Euro Lube" }],
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0a1f44",
};

// Google Analytics 4 measurement ID (public by design). Only loaded in production builds.
const gaId = "G-GH7WC2VZFH";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <AnalyticsEvents />
        {process.env.NODE_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
