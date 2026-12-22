import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Roadside from "@/components/Roadside";
import ServiceArea from "@/components/ServiceArea";
import Trust from "@/components/Trust";
import SiteFooter from "@/components/SiteFooter";

// Title, description and Open Graph come from the root layout; this adds the language alternates.
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", es: "/es", "x-default": "/" } },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <Pricing />
        <Roadside />
        <ServiceArea />
        <Trust />
      </main>
      <SiteFooter />
    </>
  );
}
