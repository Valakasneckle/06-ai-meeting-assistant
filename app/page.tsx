import Hero from "@/components/sections/Hero";
import TranscriptPreview from "@/components/sections/TranscriptPreview";
import SummaryPreview from "@/components/sections/SummaryPreview";
import ActionItems from "@/components/sections/ActionItems";
import Integrations from "@/components/sections/Integrations";
import Features from "@/components/sections/Features";
import Security from "@/components/sections/Security";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TranscriptPreview />
      <SummaryPreview />
      <ActionItems />
      <Integrations />
      <Features />
      <Security />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
