import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { tiers } from "@/lib/pricing";

// next/font self-hosts the font at build time: no runtime request to Google, no layout shift.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mobile European Oil Change & Roadside Service in Westchester | Quick Mobile Euro Lube",
  description:
    `Full-synthetic, OEM-spec oil changes with a free waterless car wash for BMW, Mercedes, Audi, VW, Porsche and more, at your home, office or fleet lot across Westchester County. From $${Math.min(...tiers.map((t) => t.price))}. Plus fast roadside help: jump-starts, flat tires, fuel and lockouts.`,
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
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
