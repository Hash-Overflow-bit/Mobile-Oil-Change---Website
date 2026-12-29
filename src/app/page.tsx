import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Roadside from "@/components/Roadside";
import ServiceArea from "@/components/ServiceArea";
import Trust from "@/components/Trust";
import SiteFooter from "@/components/SiteFooter";
import FaqList from "@/components/FaqList";
import { extraOilPerQuart, tiers, usd } from "@/lib/pricing";
import { towns, travelFee, zoneRadiusMiles } from "@/lib/serviceArea";
import { site } from "@/lib/site";

// Title, description and Open Graph come from the root layout; this adds the language alternates.
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", es: "/es", "x-default": "/" } },
};

const [four, six, v8, sprinter] = tiers;

// Questions people ask Google about mobile oil changes. Answers use only facts stated elsewhere on the site.
const faqs = [
  {
    q: "Can someone come to my house and change my oil?",
    a: `Yes. ${site.name} comes to homes, offices and fleet lots in ${towns.length} Westchester towns. We bring the oil, the filter and our own tools, and work on European cars and Mercedes Sprinter vans.`,
  },
  {
    q: "How much does a mobile oil change cost?",
    a: `${usd(four.price)} for a 4-cylinder European car, ${usd(six.price)} for a 6-cylinder, ${usd(v8.price)} for a V8 and ${usd(sprinter.price)} for a Sprinter diesel, plus tax. Oil, filter and labor are included. Travel is free within ${zoneRadiusMiles.core} miles of Yonkers and ${usd(travelFee.extended)} from ${zoneRadiusMiles.core} to ${zoneRadiusMiles.extended} miles.`,
  },
  {
    q: "Why does a European car oil change cost more?",
    a: `BMW, Mercedes, Audi, VW and Porsche engines need full-synthetic oil that meets the maker's own approval, and larger engines hold more of it. Our price covers a set number of quarts for your engine, and extra oil is ${usd(extraOilPerQuart)} a quart.`,
  },
  {
    q: "Do I need a driveway?",
    a: "No. A driveway, an office lot, a covered garage or a street space can work. We need level ground, room to work around the car and permission to be there.",
  },
  {
    q: "What happens to the old oil?",
    a: "We seal the used oil and old filter, take them away and deliver them to a licensed recycling facility.",
  },
];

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
        <div className="pt-20 lg:pt-28">
          <FaqList title="Mobile oil change questions" faqs={faqs} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
