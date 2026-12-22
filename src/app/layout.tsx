import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { tiers } from "@/lib/pricing";
import { localBusinessJsonLd, siteUrl } from "@/lib/seo";

// next/font self-hosts the font at build time: no runtime request to Google, no layout shift.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Mobile European Oil Change & Roadside Service in Westchester | Quick Mobile Euro Lube";
const description = `Full-synthetic, OEM-spec oil changes with a free waterless car wash for BMW, Mercedes, Audi, VW, Porsche and more, at your home, office or fleet lot across Westchester County. From $${Math.min(...tiers.map((t) => t.price))}. Plus fast roadside help: jump-starts, flat tires, fuel and lockouts.`;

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
      </body>
    </html>
  );
}
