import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// next/font self-hosts the font at build time: no runtime request to Google, no layout shift.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mobile European Oil Change in Westchester | European Mobile Lube",
  description:
    "Full-synthetic, OEM-spec oil changes for BMW, Mercedes, Audi, VW, Porsche and more, done in your driveway across Westchester County. Flat-rate from $145. Book online.",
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
