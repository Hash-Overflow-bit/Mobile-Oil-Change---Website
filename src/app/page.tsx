import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Roadside from "@/components/Roadside";
import ServiceArea from "@/components/ServiceArea";
import Trust from "@/components/Trust";
import SiteFooter from "@/components/SiteFooter";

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
